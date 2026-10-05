import { CreateBookmarkType } from "../../../shared";

export interface UpdateBookmarkType extends Partial<CreateBookmarkType> {
  id: number;
  userId: number;
  is_read?: boolean;
}
