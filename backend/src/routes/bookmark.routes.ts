import { requireAuth, validate } from "./../middleware";
import { Router } from "express";
import {
  createBookmark,
  getBookmarkById,
  getBookmarksByUserId,
  testDatabaseConnection,
  updateBookmark,
} from "../controllers";
import { createBookmarkSchema } from "../../../shared/schemas/bookmark.schema";
import { asyncHandler } from "../utils";

const router = Router();

router.get("/health-check", testDatabaseConnection);
router.post(
  "/",
  requireAuth,
  validate(createBookmarkSchema),
  asyncHandler(createBookmark),
);

router.get("/", requireAuth, asyncHandler(getBookmarksByUserId));

router.get("/:id", requireAuth, asyncHandler(getBookmarkById));

router.put(
  "/:id",
  requireAuth,
  validate(createBookmarkSchema),
  asyncHandler(updateBookmark),
);

export default router;
