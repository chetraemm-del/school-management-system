import type { NextFunction, Request, Response } from "express";

type UserRole = "teacher" | "admin" | "super" | "librarian" | "office";

type AuthenticatedRequest = Request & {
  user?: {
    id?: string;
    email?: string;
    role?: UserRole;
    username?: string;
  };
};

const restrict = (...allowedRoles: UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: "Unauthorized",
      });
      return;
    }

    const { role } = req.user;

    if (role === "super" || allowedRoles.includes(role as UserRole)) {
      next();
      return;
    }

    res.status(403).json({
      success: false,
      error: "You do not have permission to perform this action!",
    });
  };
};

export default restrict;