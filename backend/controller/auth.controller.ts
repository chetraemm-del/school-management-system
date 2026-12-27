import type { CookieOptions, NextFunction, Request, Response } from "express";
import User from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

type UserRole = 'teacher'|'admin' | 'super' | 'librarian' | 'office';

type AuthenticatedRequest = Request & {
  user?: {
    id?: string;
    email?: string;
    role?: UserRole;
    username?: string;
  };
};

const getCookieSameSite = (): CookieOptions["sameSite"] => {
  const sameSite = process.env.COOKIE_SAMESITE?.trim().toLowerCase();

  if (sameSite === "strict" || sameSite === "lax" || sameSite === "none") {
    return sameSite;
  }

  return "lax";
};

const signup = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.body.password) {
      res.status(400).json({
        success: false,
        error: "Password is required!",
      });
      return;
    }

    const authRequest = req as AuthenticatedRequest;
    if (authRequest.user && authRequest.user.role !== "super" && req.body.role === "admin") {
      res.status(403).json({
        success: false,
        error: "Only super user can create admin account!",
      });
      return;
    }

    const hashedPassword = await bcryptjs.hash(req.body.password, 10);
    const newUser = await User.create({
      ...req.body,
      password: hashedPassword,
    });

    const userObject =
      typeof (newUser as { toObject?: () => Record<string, unknown> }).toObject === "function"
        ? (newUser as { toObject: () => Record<string, unknown> }).toObject()
        : newUser;
    const { password: _password, ...userWithoutPassword } = userObject as {
      password?: string;
    };

    res.status(201).json({
      success: true,
      result: userWithoutPassword,
    });
  } catch (error) {
    next(error);
  }
};

const sigin = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({
        success: false,
        error: "Email and password are required!",
      });
      return;
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      res.status(404).json({
        success: false,
        error: "Unauthorization",
      });
      return;
    }

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({
        success: false,
        error: "Password is not match!",
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET || "development-secret";
    const token = jwt.sign({ userId: user.id }, jwtSecret, {
      expiresIn: process.env.JWT_LIFETIME || "1d",
    });

    const cookieDomain = process.env.COOKIE_DOMAIN?.trim();
    const cookieSameSite = getCookieSameSite();

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: Number(process.env.COOKIE_EXPIRE || 1) * 24 * 60 * 60 * 1000,
      domain: cookieDomain || "localhost",
      sameSite: cookieSameSite,
    });

    res.status(200).json({
      success: true,
      result: {
        username: user.username,
        email: user.email,
        role: user.role,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

const signout = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authRequest = req as AuthenticatedRequest;
    if (!authRequest.user) {
      res.status(401).json({
        success: false,
        error: "Unauthorization",
      });
      return;
    }

    const cookieDomain = process.env.COOKIE_DOMAIN?.trim();
    const cookieSameSite = getCookieSameSite();

    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: Number(process.env.COOKIE_EXPIRE || 1) * 24 * 60 * 60 * 1000,
      domain: cookieDomain || "localhost",
      sameSite: cookieSameSite,
    });

    res.status(200).json({
      success: true,
      result: "Signout successfully!",
    });
  } catch (error) {
    next(error);
  }
};

const me = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authRequest = req as AuthenticatedRequest;

    if (!authRequest.user) {
      res.status(401).json({
        success: false,
        error: "Unauthorization",
      });
      return;
    }

    res.status(200).json({
      success: true,
      result: authRequest.user,
    });
  } catch (error) {
    next(error);
  }
};

const signin = sigin;

export { sigin, signin, signout, signup, me };

