import { Router } from "express";
import { requireAuth, validate } from "../middleware/index.js";
import { asyncHandler } from "../utils/index.js";
import {
  createTag,
  deleteTag,
  getTags,
  updateTag,
} from "../controllers/index.js";
import {
  createTagSchema,
  tagIdSchema,
} from "../../../shared/schemas/tag.schema.js";

const router = Router();

router.post(
  "/",
  requireAuth,
  validate(createTagSchema),
  asyncHandler(createTag),
);

router.get("/", requireAuth, asyncHandler(getTags));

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
