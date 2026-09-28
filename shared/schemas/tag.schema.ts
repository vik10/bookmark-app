import z from "zod";

export const createTagSchema = z.object({
  name: z.string().trim().min(1, "Name is requried").max(100),
});

export const tagIdSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/, "Tag ID must be a valid number")
    .transform(Number)
    .pipe(z.number().int().positive()),
});
