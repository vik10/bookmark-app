import { CreateBookmarkType } from "../../../shared/index.js";

export interface UpdateBookmarkType extends Partial<CreateBookmarkType> {
  id: number;
  userId: number;
  is_read?: boolean;
}
