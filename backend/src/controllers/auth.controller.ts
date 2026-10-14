import { Request, Response } from "express";
import { authService } from "../services/index.js";
import { createAppError } from "../utils/index.js";
import { userRepository } from "../repositories/index.js";
import { getAuthenticatedUserId } from "../middleware/index.js";

export const signup = async (req: Request, res: Response) => {
  const { firstName, lastName, password, email } = req.body;
  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();

  const result = await authService.signupUser(fullName, email, password);
  res.status(201).json(result);
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const result = await authService.loginUser(email, password);
  req.session.userId = result.data.id;
  res.status(200).json(result);
};

export const logout = (req: Request, res: Response) => {
  req.session.destroy((error) => {
    if (error) {
      throw createAppError("Unable to logout", 500);
    }
    res.clearCookie("connect.sid");
    res.status(200).json({ message: "Logout successful" });
  });
};

export const getCurrentUser = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const user = await userRepository.findUserById(userId);
  res.status(200).json({
    message: "User authenticated",
    data: {
      isAuthenticated: true,
      user,
    },
  });
};
