import { UpdateBookmarkType } from "./../repositories/bookmarks.type";
import { CreateBookmarkType, QueryParamsType } from "../../../shared";
import { bookmarkRepository, tagRepository } from "../repositories/index";
import { createAppError } from "../utils";

export const createBookmark = async (
  data: CreateBookmarkType & { userId: number },
) => {
  const { userId } = data;
  const tagIds = data.tagIds ?? [];
  const existingTags = await tagRepository.getTags(userId);
  const existingTagIds = existingTags.map((tag) => tag.id);
  const existingTagIdsSet = new Set(existingTagIds);
  const hasTagId = tagIds.every((tagId) => existingTagIdsSet.has(tagId));

  if (!hasTagId) {
    throw createAppError("One or more tags are invalid", 400);
  }
  const bookmark = await bookmarkRepository.insertBookmark({
    ...data,
    tagIds,
  });
  return {
    message: "bookmark created successfully",
    data: { id: bookmark.id },
  };
};

export const getBookmarksByUserId = async (
  userId: number,
  query: QueryParamsType,
) => {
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
  const existingTags = await tagRepository.getTags(data.userId);
  const existingTagIds = existingTags.map((tag) => tag.id);
  const existingTagIdsSet = new Set(existingTagIds);
  const hasTagId = tagIds.every((tagId) => existingTagIdsSet.has(tagId));

  if (!hasTagId) {
    throw createAppError("One or more tags are invalid", 400);
  }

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
  const isBookmarkDeleted = await bookmarkRepository.deleteBookmark(id, userId);

  if (!isBookmarkDeleted) {
    throw createAppError("Bookmark not found", 404);
  }
};
