import { requireAuth, validate } from "./../middleware/index.js";
import { Router } from "express";
import {
  createBookmark,
  deleteBookmark,
  getBookmarkById,
  getBookmarksByUserId,
  markBookmarkAsRead,
  testDatabaseConnection,
  updateBookmark,
} from "../controllers/index.js";
import {
  bookmarkIdSchema,
  bookmarkQuerySchema,
  createBookmarkSchema,
} from "../../../shared/schemas/bookmark.schema.js";
import { asyncHandler } from "../utils/index.js";

const router = Router();

router.get("/health-check", testDatabaseConnection);
router.post(
  "/",
  requireAuth,
  validate(createBookmarkSchema),
  asyncHandler(createBookmark),
);

router.get(
  "/",
  requireAuth,
  validate(bookmarkQuerySchema),
  asyncHandler(getBookmarksByUserId),
);

router.get(
  "/:id",
  requireAuth,
  validate(bookmarkIdSchema, "params"),
  asyncHandler(getBookmarkById),
);

router.put(
  "/:id",
  requireAuth,
  validate(createBookmarkSchema),
  validate(bookmarkIdSchema, "params"),
  asyncHandler(updateBookmark),
);

router.put(
  "/:id/read",
  requireAuth,
  validate(bookmarkIdSchema, "params"),
  asyncHandler(markBookmarkAsRead),
);

router.delete(
  "/:id",
  requireAuth,
  validate(bookmarkIdSchema, "params"),
  asyncHandler(deleteBookmark),
);

export default router;
