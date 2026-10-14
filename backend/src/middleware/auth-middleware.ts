import { NextFunction, Request, Response } from "express";
import { createAppError } from "../utils/index.js";

export const getAuthenticatedUserId = (req: Request): number => {
  const userId = req.session?.userId;
  if (!Number.isInteger(userId) || !userId) {
    throw createAppError("Unauthorized", 401);
  }
  return userId;
};

export const requireAuth = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  getAuthenticatedUserId(req);
  next();
};
