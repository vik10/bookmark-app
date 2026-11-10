import {
  bookmarkRepository,
  shareRepository,
  userRepository,
} from "../repositories";
import { createAppError } from "../utils";

export const shareBookmark = async (
  id: number,
  userId: number,
  email: string,
) => {
  const result = await bookmarkRepository.getBookmarkById(id, userId);
  if (!result) {
    throw createAppError("Invalid bookmark id", 400);
  }

  const shareUser = await userRepository.findUserByEmail(email);

  if (!shareUser) {
    throw createAppError("Invalid email address of user", 400);
  }

  const hasBookmarkShared = await shareRepository.getsharedBookmark(
    id,
    shareUser.id,
  );
  if (hasBookmarkShared) {
    throw createAppError("Bookmark already shared with this user", 400);
  }

  await shareRepository.shareBookmark(id, shareUser.id);
  return { message: "Bookmark shared successfully" };
};
