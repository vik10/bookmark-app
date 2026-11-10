import { Router } from "express";
import { requireAuth, validate } from "../middleware";
import { bookmarkIdSchema, emailSchema } from "../../../shared";
import { asyncHandler } from "../utils";
import { shareBookmark } from "../controllers";

const router = Router();

router.post(
  "/:id/share",
  requireAuth,
  validate(emailSchema),
  validate(bookmarkIdSchema, "params"),
  asyncHandler(shareBookmark),
);

export default router;
