import z from "zod";

export const createBookmarkSchema = z.object({
  title: z.string().trim().min(1, "Title is requried").max(255),
  url: z.url("Enter a valid URl"),
  description: z.string().nullish(),
});

export const bookmarkIdSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/, "Bookmark ID must be a valid number")
    .transform(Number)
    .pipe(z.number().int().positive()),
});
