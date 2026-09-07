import { UpdateBookmarkType } from "./../repositories/bookmarks.type";
import { CreateBookmarkType, QueryParamsType } from "../../../shared";
import {
  insertBookmark,
  getBookmarksByUserId,
  getBookmarkById,
  updateBookmark,
} from "../repositories";
import { createAppError } from "../utils";

export const createBookmarkService = async (
  data: CreateBookmarkType & { userId: string },
) => {
  const bookmark = await insertBookmark(data);
  return {
    message: "bookmark created successfully",
    data: { id: bookmark.id },
  };
};

export const getBookmarksByUserIdService = async (
  userId: number,
  query: QueryParamsType,
) => {
  const result = await getBookmarksByUserId(userId, query);
  return {
    data: result,
  };
};

export const getBookmarkByIdServic = async (id: string) => {
  const bookmark = await getBookmarkById(id);
  if (!bookmark) {
    throw createAppError("Bookmark not found", 404);
  }
  return {
    data: bookmark,
  };
};

export const updateBookmarkService = async (data: UpdateBookmarkType) => {
  const updatedBookmark = await updateBookmark(data);
  return {
    data: updatedBookmark,
  };
};
