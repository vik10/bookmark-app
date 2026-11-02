import { Request, Response } from "express";
import { logger, pool } from "../config/index";
import { bookmarkService } from "../services/index";
import {
  bookmarkIdSchema,
  bookmarkQuerySchema,
} from "../../../shared/schemas/bookmark.schema";
import { getAuthenticatedUserId } from "../middleware/index";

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
  const result = await bookmarkService.createBookmark({
    ...req.body,
    userId: getAuthenticatedUserId(req),
  });
  res.status(201).json(result);
};

export const createBulkBookmarks = async (req: Request, res: Response) => {
  const result = await bookmarkService.createBulkBookmarks(
    req.body.bookmarks,
    getAuthenticatedUserId(req),
  );
  res.status(201).json(result);
};

export const getBookmarksByUserId = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const query = bookmarkQuerySchema.parse(req.query);
  const result = await bookmarkService.getBookmarksByUserId(userId, query);
  res.status(200).json(result);
};

export const getBookmarkById = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const { id } = bookmarkIdSchema.parse(req.params);

  const bookmark = await bookmarkService.getBookmarkByIdServic(id, userId);
  res.status(200).json(bookmark);
};

export const updateBookmark = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);

  const { title, url, tagIds } = req.body;
  const { id } = bookmarkIdSchema.parse(req.params);
  const updatedBookmark = await bookmarkService.updateBookmark({
    title,
    url,
    id,
    userId,
    tagIds,
  });
  res.status(200).json(updatedBookmark);
};

export const markBookmarkAsRead = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const { id } = bookmarkIdSchema.parse(req.params);
  const updatedBookmark = await bookmarkService.markBookmarkAsRead(id, userId);
  res.status(200).json(updatedBookmark);
};

export const deleteBookmark = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const { id } = bookmarkIdSchema.parse(req.params);

  await bookmarkService.deleteBookmark(id, userId);
  res.status(204).send();
};

export const deleteBulkBookmarks = async (req: Request, res: Response) => {
  const userId = getAuthenticatedUserId(req);
  const { bookmarkIds } = req.body;
  const result = await bookmarkService.deleteBulkBookmarks(bookmarkIds, userId);
  res.status(200).json(result);
};
