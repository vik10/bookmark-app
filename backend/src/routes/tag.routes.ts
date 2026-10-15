import { Router } from "express";
import { requireAuth, validate } from "../middleware/index";
import { asyncHandler } from "../utils/index";
import {
  createTag,
  deleteTag,
  getTags,
  updateTag,
} from "../controllers/index";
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
