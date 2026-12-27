import bcryptjs from "bcryptjs";
import type { NextFunction, Request, Response } from "express";
import User from "../models/user.model.js";

type UserRole = "cashier" | "admin" | "super";

type AuthenticatedRequest = Request & {
  user?: {
    email: string;
    role: UserRole;
  };
};

const findAllUsers = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const page = Number.parseInt(String(req.query.page ?? "1"), 10) || 1;
    const limit = Number.parseInt(String(req.query.limit ?? "10"), 10) || 10;
    const skip = (page - 1) * limit;
    const search = typeof req.query.search === "string" ? req.query.search : "";
    const querySearch: Record<string, unknown> = {};

    if (search) {
      querySearch.$or = [
        { username: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const baseQuery: any = {
      ...querySearch,
      role: { $ne: "super" as const },
      email: { $ne: req.user.email },
    };

    const users = await User.find(baseQuery)
      .skip(skip)
      .limit(limit)
      .sort({ _id: -1 });

    const total = await User.countDocuments(baseQuery);
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      result: users,
      totalPages,
    });
  } catch (error) {
    next(error);
  }
};

const findOneUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);

    if (!user) {
      res.status(404).json({
        success: false,
        error: "Document not found with that ID!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      result: user,
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const userId = req.params.id;
    const { role, password } = req.body as {
      role?: UserRole;
      password?: string;
    };

    if (!role) {
      res.status(403).json({
        success: false,
        error: "Please provide role!",
      });
      return;
    }

    if (req.user.role !== "super" && role === "admin") {
      res.status(403).json({
        success: false,
        error: "Only super users can update admin accounts",
      });
      return;
    }

    const updateData = { ...req.body };

    if (password) {
      updateData.password = await bcryptjs.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    });

    if (!updatedUser) {
      res.status(404).json({
        success: false,
        error: "User not found!",
      });
      return;
    }

    res.status(200).json({
      success: true,
      result: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

const removeUser = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: "Unauthorized",
      });
      return;
    }

    const userId = req.params.id;
    const userToDelete = await User.findById(userId);

    if (!userToDelete) {
      res.status(404).json({
        success: false,
        error: "Document not found with that ID!",
      });
      return;
    }

    if (userToDelete.role === "super") {
      res.status(400).json({
        success: false,
        error: "You can't delete this user!",
      });
      return;
    }

    if (userToDelete.role === "admin" && req.user.role !== "super") {
      res.status(400).json({
        success: false,
        error: "You don't have permission to delete this user!",
      });
      return;
    }

    await userToDelete.deleteOne();

    res.status(200).json({
      success: true,
      result: "User deleted successfully!",
    });
  } catch (error) {
    next(error);
  }
};

export { findAllUsers, findOneUser, updateUser, removeUser };
