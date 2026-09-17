import { Request, Response } from "express";
import { logger, pool } from "../config";
import { bookmarkService } from "../services/index";
import { bookmarkQuerySchema } from "../../../shared/schemas/bookmark.schema";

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
  const result = await bookmarkService.createBookmarkService({
    ...req.body,
    userId: req.session.userId,
  });
  res.status(201).json(result);
};

export const getBookmarksByUserId = async (req: Request, res: Response) => {
  const userId = req.session.userId;
  const query = bookmarkQuerySchema.parse(req.query);
  const result = await bookmarkService.getBookmarksByUserIdService(
    Number(userId),
    query,
  );
  res.status(200).json(result);
};

export const getBookmarkById = async (req: Request, res: Response) => {
  const userId = req.session.userId;
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;

  const bookmark = await bookmarkService.getBookmarkByIdServic(
    id,
    Number(userId),
  );
  res.status(200).json(bookmark);
};

export const updateBookmark = async (req: Request, res: Response) => {
  const userId = Number(req.session.userId);

  const { title, url } = req.body;
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const updatedBookmark = await bookmarkService.updateBookmarkService({
    title,
    url,
    id,
    userId,
  });
  res.status(200).json(updatedBookmark);
};

export const markBookmarkAsRead = async (req: Request, res: Response) => {
  const userId = Number(req.session.userId);
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const updatedBookmark = await bookmarkService.markBookmarkAsReadService(
    id,
    userId,
  );
  res.status(200).json(updatedBookmark);
};

export const deleteBookmark = async (req: Request, res: Response) => {
  const userId = Number(req.session.userId);
  const idParam = req.params.id;
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  logger.info(id);
  logger.info(userId);
  await bookmarkService.deleteBookmarkService(id, userId);
  res.status(204).send();
};
