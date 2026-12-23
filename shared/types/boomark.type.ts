import z from "zod";
import { bookmarkQuerySchema, createBookmarkSchema } from "../schemas/index";

export type CreateBookmarkType = z.output<typeof createBookmarkSchema>;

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
  priority: "high" | "medium" | "low";
  created_at: string;
  user_id: number;
  is_read: boolean;
  tags: BookmarkTagType[];
};
