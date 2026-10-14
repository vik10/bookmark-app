import { Router } from "express";
import { getCurrentUser, login, logout, signup } from "../controllers/index.js";
import { requireAuth, validate } from "../middleware/index.js";
import {
  loginSchema,
  signupSchema,
} from "../../../shared/schemas/auth.schema.js";
import { asyncHandler } from "../utils/index.js";

const router = Router();

router.post("/signup", validate(signupSchema), asyncHandler(signup));

router.post("/login", validate(loginSchema), asyncHandler(login));

router.post("/logout", requireAuth, logout);

router.get("/me", requireAuth, getCurrentUser);
export default router;
