import { requireAuth, validate } from "./../middleware/index";
import { Router } from "express";
import {
  createBookmark,
  createBulkBookmarks,
  deleteBookmark,
  deleteBulkBookmarks,
  getBookmarkById,
  getBookmarksByUserId,
  markBookmarkAsRead,
  testDatabaseConnection,
  updateBookmark,
} from "../controllers/index";
import {
  bookmarkIdSchema,
  bookmarkQuerySchema,
  createBookmarkSchema,
  createBulkBookmarkSchema,
  deleteBulkBookmarksSchema,
} from "../../../shared/schemas/bookmark.schema";
import { asyncHandler } from "../utils/index";

const router = Router();

router.get("/health-check", testDatabaseConnection);
router.post(
  "/",
  requireAuth,
  validate(createBookmarkSchema),
  asyncHandler(createBookmark),
);

router.post(
  "/bulk",
  requireAuth,
  validate(createBulkBookmarkSchema),
  asyncHandler(createBulkBookmarks),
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
  "/bulk",
  requireAuth,
  validate(deleteBulkBookmarksSchema),
  asyncHandler(deleteBulkBookmarks),
);

router.delete(
  "/:id",
  requireAuth,
  validate(bookmarkIdSchema, "params"),
  asyncHandler(deleteBookmark),
);

export default router;
