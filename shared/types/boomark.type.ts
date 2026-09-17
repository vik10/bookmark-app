import z from "zod";
import { bookmarkQuerySchema, createBookmarkSchema } from "../schemas";

export type CreateBookmarkType = z.infer<typeof createBookmarkSchema>;

export type QueryParamsType = z.infer<typeof bookmarkQuerySchema>;
