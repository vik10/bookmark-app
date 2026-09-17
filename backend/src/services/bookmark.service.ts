import { UpdateBookmarkType } from "./../repositories/bookmarks.type";
import { CreateBookmarkType, QueryParamsType } from "../../../shared";
import { bookmarkRepository } from "../repositories/index";
import { createAppError } from "../utils";

export const createBookmarkService = async (
  data: CreateBookmarkType & { userId: string },
) => {
  const bookmark = await bookmarkRepository.insertBookmark(data);
  return {
    message: "bookmark created successfully",
    data: { id: bookmark.id },
  };
};

export const getBookmarksByUserIdService = async (
  userId: number,
  query: QueryParamsType,
) => {
  const result = await bookmarkRepository.getBookmarksByUserId(userId, query);
  return {
    data: result,
  };
};

export const getBookmarkByIdServic = async (id: string, userId: number) => {
  const bookmark = await bookmarkRepository.getBookmarkById(id, userId);
  if (!bookmark) {
    throw createAppError("Bookmark not found", 404);
  }
  return {
    data: bookmark,
  };
};

export const updateBookmarkService = async (data: UpdateBookmarkType) => {
  const updatedBookmark = await bookmarkRepository.updateBookmark(data);
  if (!updatedBookmark) {
    throw createAppError("Bookmark not found", 404);
  }
  return {
    data: updatedBookmark,
  };
};

export const markBookmarkAsReadService = async (id: string, userId: number) => {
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

export const deleteBookmarkService = async (id: string, userId: number) => {
  const isBookmarkDeleted = await bookmarkRepository.deleteBookmark(id, userId);

  if (!isBookmarkDeleted) {
    throw createAppError("Bookmark not found", 404);
  }
};
