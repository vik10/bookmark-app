import { Request, Response } from "express";
import { tagService } from "../services/index.js";
import { tagIdSchema } from "../../../shared/schemas/tag.schema.js";
import { getAuthenticatedUserId } from "../middleware/index.js";

export const createTag = async (req: Request, res: Response) => {
  const { name } = req.body;
  const userId = getAuthenticatedUserId(req);
  const result = await tagService.createTag(name, userId);
  res.status(201).json(result);
};

export const getTags = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const result = await tagService.getTags(userId);
  res.status(200).json(result);
};

export const updateTag = async (req: Request, res: Response) => {
  const { name } = req.body;
  const userId = getAuthenticatedUserId(req);
  const { id } = tagIdSchema.parse(req.params);

  const result = await tagService.updateTag(name, userId, id);
  res.status(200).json(result);
};

export const deleteTag = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const { id } = tagIdSchema.parse(req.params);

  await tagService.deleteTag(userId, id);
  res.status(204).send();
};
