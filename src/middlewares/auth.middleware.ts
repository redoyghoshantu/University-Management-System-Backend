import { Request, Response, NextFunction } from "express";
import prisma from "../config/db.js";
import { verifyToken } from "../utils/jwt.js";
import { isLoggedOut } from "../utils/session.js";
import AppError from "../utils/AppError.js";

declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: string };
    }
  }
}

export const auth = (...allowedRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new AppError(401, "You are not authorized");
      }

      let decoded;
      try {
        decoded = verifyToken(authHeader.split(" ")[1], process.env.JWT_ACCESS_SECRET as string);
      } catch {
        throw new AppError(401, "Invalid or expired token");
      }

      // deleted user বা logout করা token আটকাতে database check
      const user = await prisma.user.findFirst({ where: { id: decoded.id, deletedAt: null } });
      if (!user || (await isLoggedOut(user.id, decoded.iat))) {
        throw new AppError(401, "Session expired. Please log in again");
      }

      if (allowedRoles.length && !allowedRoles.includes(user.role)) {
        throw new AppError(403, "You do not have permission for this action");
      }

      req.user = { id: user.id, role: user.role };
      next();
    } catch (error) {
      next(error);
    }
  };
};