import z from "zod";
import { bookmarkQuerySchema, createBookmarkSchema } from "../schemas/index.js";

export type CreateBookmarkType = z.infer<typeof createBookmarkSchema>;

export type QueryParamsType = z.infer<typeof bookmarkQuerySchema>;

export type BookmarkTagType = {
  id: number;
  name: string;
};

export type BookmarkType = {
  id: number;
  title: string;
  url: string;
  description: string | null;
  created_at: string;
  user_id: number;
  is_read: boolean;
  tags: BookmarkTagType[];
};
