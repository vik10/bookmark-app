import { CreateBookmarkType } from "../../../shared";

export interface UpdateBookmarkType extends Partial<CreateBookmarkType> {
  id: string;
  userId: number;
  is_read?: boolean;
}
