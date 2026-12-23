import z from "zod";

export const createBookmarkSchema = z.object({
  title: z.string().trim().min(1, "Title is requried").max(255),
  url: z.url("Enter a valid URl"),
  description: z.string().nullish(),
  tagIds: z.array(z.number().int()).optional(),
  priority: z.enum(["high", "medium", "low"]).default("medium"),
});

export const createBulkBookmarkSchema = z.object({
  bookmarks: z.array(createBookmarkSchema),
});

export const deleteBulkBookmarksSchema = z.object({
  bookmarkIds: z
    .array(z.number().int().positive())
    .min(1, "Select at least one bookmark")
    .refine((ids) => new Set(ids).size === ids.length, "Bookmark IDs must be unique"),
});

export const bookmarkIdSchema = z.object({
  id: z
    .union([z.string().regex(/^\d+$/, "Bookmark ID must be a valid number")])
    .transform(Number)
    .pipe(z.number().int().positive()),
});

export const bookmarkQuerySchema = z.object({
  search: z.string().optional(),
  sort: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  tags: z.preprocess((val) => {
    if (!val) return undefined;

    // Case 1: Comma-separated string -> "?tags=1,2,3"
    // val is "1,2,3" (string)
    if (typeof val === "string") {
      return val
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      // returns ["1", "2", "3"]
    }

    // Case 2: Repeated parameters -> "?tags=1&tags=2"
    // Express already turned val into ["1", "2"]
    if (Array.isArray(val)) {
      return val;
      // returns ["1", "2"] as-is
    }

    return val;
  }, z.array(z.coerce.number().int().positive()).optional()),
});
