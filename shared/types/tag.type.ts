import z from "zod";
import { createTagSchema } from "../schemas";

export type CreateTagType = z.infer<typeof createTagSchema>;
