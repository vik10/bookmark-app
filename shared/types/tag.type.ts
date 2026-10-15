import z from "zod";
import { createTagSchema } from "../schemas/index";

export type CreateTagType = z.infer<typeof createTagSchema>;
