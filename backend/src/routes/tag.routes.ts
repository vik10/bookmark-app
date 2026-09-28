import { Router } from "express";
import { requireAuth, validate } from "../middleware";
import { asyncHandler } from "../utils";
import { createTag, deleteTag, getTag, updateTag } from "../controllers";
import {
  createTagSchema,
  tagIdSchema,
} from "../../../shared/schemas/tag.schema";

const router = Router();

router.post(
  "/",
  requireAuth,
  validate(createTagSchema),
  asyncHandler(createTag),
);

router.get("/", requireAuth, asyncHandler(getTag));

router.put(
  "/:id",
  requireAuth,
  validate(createTagSchema),
  validate(tagIdSchema, "params"),
  asyncHandler(updateTag),
);

router.delete(
  "/:id",
  requireAuth,
  validate(tagIdSchema, "params"),
  asyncHandler(deleteTag),
);

export default router;
