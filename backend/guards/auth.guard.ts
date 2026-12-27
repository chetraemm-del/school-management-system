import jwt, { type JwtPayload } from "jsonwebtoken";
import User from "../models/user.model.js";
import type { Request, Response, NextFunction } from "express";

type UserRole = "teacher" | "admin" | "super" | "librarian" | "office";

type AuthenticatedRequest = Request & {
  user?: {
    id?: string;
    email?: string;
    role?: UserRole;
    username?: string;
  };
};

type DecodedToken = JwtPayload & {
  userId: string;
};

const authGuard = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      res.status(401).json({
        success: false,
        error: "Authentication Invalid: No token provided!",
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET || "development-secret";
    const payload = jwt.verify(token, jwtSecret) as DecodedToken;

    if (!payload.userId) {
      res.status(401).json({
        success: false,
        error: "Authentication Invalid: Token payload is invalid!",
      });
      return;
    }

    const user = await User.findById(payload.userId);
    if (!user) {
      res.status(401).json({
        success: false,
        error: "Authentication Invalid: User not found!",
      });
      return;
    }

    (req as AuthenticatedRequest).user = user;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      error: "Authentication Invalid: Token verification failed!",
    });
  }
};

export default authGuard;
