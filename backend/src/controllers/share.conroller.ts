import { Request, Response } from "express";
import { getAuthenticatedUserId } from "../middleware";
import { shareBookmarkService } from "../services";

export const shareBookmark = async (req: Request, res: Response) => {
  const { email } = req.body;
  const userId = getAuthenticatedUserId(req);
  const id = Number(req.params.id);
  const result = await shareBookmarkService.shareBookmark(id, userId, email);
  res.status(200).json(result);
};
