import z from "zod";

export const createBookmarkSchema = z.object({
  title: z.string().trim().min(1, "Title is requried").max(255),
  url: z.url("Enter a valid URl"),
  description: z.string().nullish(),
  tagIds: z.array(z.number().int()).optional(),
});

export const bookmarkIdSchema = z.object({
  id: z
    .union([
      z.string().regex(/^\d+$/, "Bookmark ID must be a valid number"),
      z.number().int().positive(),
    ])
    .transform(Number)
    .pipe(z.number().int().positive()),
});

export const bookmarkQuerySchema = z.object({
  search: z.string().optional(),
  sort: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
});
