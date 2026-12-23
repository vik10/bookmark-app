import { UpdateBookmarkType } from "./../repositories/bookmarks.type";
import { CreateBookmarkType, QueryParamsType } from "../../../shared/index";
import { bookmarkRepository, tagRepository } from "../repositories/index";
import { createAppError } from "../utils/index";

export const createBookmark = async (
  data: CreateBookmarkType & { userId: number },
) => {
  const { userId } = data;
  const tagIds = data.tagIds ?? [];

  if (tagIds && tagIds.length > 3) {
    throw createAppError("Bookmark can be tagged with max 3 tags only.", 400);
  }

  await checkInvalidTags(userId, tagIds);

  const bookmark = await bookmarkRepository.insertBookmark({
    ...data,
    tagIds,
  });
  return {
    message: "bookmark created successfully",
    data: { id: bookmark.id },
  };
};

export const createBulkBookmarks = async (
  bookmarks: CreateBookmarkType[],
  userId: number,
) => {
  if (bookmarks.length === 0) {
    throw createAppError("invalid bookmark data", 400);
  }
  const mediumPriorityBookmarks = bookmarks.map((bookmark) => ({
    ...bookmark,
    priority: "medium" as const,
  }));
  const result = await bookmarkRepository.insertBulkBookmarks(
    mediumPriorityBookmarks,
    userId,
  );
  return {
    data: result,
  };
};

export const getBookmarksByUserId = async (
  userId: number,
  query: QueryParamsType,
) => {
  await checkInvalidTags(userId, query.tags);

  const result = await bookmarkRepository.getBookmarksByUserId(userId, query);
  return {
    data: result,
  };
};

export const getBookmarkByIdServic = async (id: number, userId: number) => {
  const bookmark = await bookmarkRepository.getBookmarkById(id, userId);
  if (!bookmark) {
    throw createAppError("Bookmark not found", 404);
  }
  return {
    data: bookmark,
  };
};

export const updateBookmark = async (data: UpdateBookmarkType) => {
  const tagIds = data.tagIds ?? [];
  const { id, userId } = data;

  const bookmark = await bookmarkRepository.getBookmarkById(id, userId);

  if (!bookmark) {
    throw createAppError("Bookmark not found", 404);
  }

  if (!bookmark.is_owner) {
    throw createAppError("Don't have permission to edit", 403);
  }

  if (tagIds && tagIds.length > 3) {
    throw createAppError("Bookmark can be tagged with max 3 tags only.", 400);
  }

  await checkInvalidTags(userId, tagIds);

  const updatedBookmark = await bookmarkRepository.updateBookmark(data);
  if (!updatedBookmark) {
    throw createAppError("Bookmark not found", 404);
  }
  return {
    data: updatedBookmark,
  };
};

export const markBookmarkAsRead = async (id: number, userId: number) => {
  const updatedBookmark = await bookmarkRepository.markBookmarkAsRead(
    id,
    userId,
  );
  if (!updatedBookmark) {
    throw createAppError("Bookmark not found", 404);
  }
  return {
    data: updatedBookmark,
  };
};

export const deleteBookmark = async (id: number, userId: number) => {
  const bookmark = await bookmarkRepository.getBookmarkById(id, userId);

  if (!bookmark) {
    throw createAppError("Bookmark not found", 404);
  }

  if (!bookmark.is_owner) {
    throw createAppError("Don't have permission to delete", 403);
  }

  const isBookmarkDeleted = await bookmarkRepository.deleteBookmark(id, userId);

  if (!isBookmarkDeleted) {
    throw createAppError("Bookmark not found", 404);
  }
};

const checkInvalidTags = async (userId: number, tagIds?: number[]) => {
  if (!tagIds?.length) {
    return;
  }

  const existingTagIds = await tagRepository.getTagIdsByuserId(userId);
  const existingTagIdsSet = new Set(existingTagIds);
  const hasTagId = tagIds.every((tagId) => existingTagIdsSet.has(tagId));

  if (!hasTagId) {
    throw createAppError("One or more tags are invalid", 400);
  }
};

export const deleteBulkBookmarks = async (
  bookmarkIds: number[],
  userId: number,
) => {
  if (bookmarkIds.length === 0) {
    throw createAppError("Bookmark IDs cannot be empty", 400);
  }
  const deletedBookmarks =
    await bookmarkRepository.deleteBulkReadBookmarksByIds(bookmarkIds, userId);
  if (deletedBookmarks.length !== bookmarkIds.length) {
    throw createAppError(
      "One or more bookmarks were not found or are not read",
      404,
    );
  }
  return {
    data: deletedBookmarks,
  };
};
