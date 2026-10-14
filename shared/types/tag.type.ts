import z from "zod";
import { createTagSchema } from "../schemas/index.js";

export type CreateTagType = z.infer<typeof createTagSchema>;
