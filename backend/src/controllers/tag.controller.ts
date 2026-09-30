import { Request, Response } from "express";
import { tagService } from "../services";

export const createTag = async (req: Request, res: Response) => {
  const { name } = req.body;
  const userId = req.session.userId;
  const result = await tagService.createTag(name, Number(userId));
  res.status(201).json(result);
};

export const getTags = async (req: Request, res: Response) => {
  const userId = req.session.userId;
  const result = await tagService.getTags(Number(userId));
  res.status(200).json(result);
};

export const updateTag = async (req: Request, res: Response) => {
  const { name } = req.body;
  const userId = req.session.userId;
  const id = String(req.params.id);

  const result = await tagService.updateTag(name, Number(userId), id);
  res.status(200).json(result);
};

export const deleteTag = async (req: Request, res: Response) => {
  const userId = req.session.userId;
  const id = String(req.params.id);

  await tagService.deleteTag(Number(userId), id);
  res.status(204).send();
};
