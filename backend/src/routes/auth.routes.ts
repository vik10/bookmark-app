import { Router } from "express";
import { getCurrentUser, login, logout, signup } from "../controllers/index";
import { requireAuth, validate } from "../middleware/index";
import {
  loginSchema,
  signupSchema,
} from "../../../shared/schemas/auth.schema";
import { asyncHandler } from "../utils/index";

const router = Router();

router.post("/signup", validate(signupSchema), asyncHandler(signup));

router.post("/login", validate(loginSchema), asyncHandler(login));

router.post("/logout", requireAuth, logout);

router.get("/me", requireAuth, getCurrentUser);
export default router;
