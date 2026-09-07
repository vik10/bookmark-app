import { Request, Response } from "express";
import { logger, pool } from "../config";
import {
  createBookmarkService,
  getBookmarkByIdServic,
  getBookmarksByUserIdService,
  updateBookmarkService,
} from "../services";

export const testDatabaseConnection = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      status: "ok",
      message: "Database connected",
      timestamp: result.rows[0],
    });
  } catch (error) {
    logger.error({ error }, "Database connection failed");
    res.status(500).json({
      status: "error",
      message: "Database connection failed",
      error: (error as Error).message,
    });
  }
};

export const createBookmark = async (req: Request, res: Response) => {
  const result = await createBookmarkService({
    ...req.body,
    userId: req.session.userId,
  });
  res.status(201).json(result);
};

export const getBookmarksByUserId = async (req: Request, res: Response) => {
  const userId = req.session.userId;
  const result = await getBookmarksByUserIdService(Number(userId), req.query);
  res.status(200).json(result);
};

export const getBookmarkById = async (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;

  const bookmark = await getBookmarkByIdServic(id);
  res.status(200).json(bookmark);
};

export const updateBookmark = async (req: Request, res: Response) => {
  const { title, url } = req.body;
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const updatedBookmark = await updateBookmarkService({ title, url, id });
  res.status(200).json(updatedBookmark);
};
