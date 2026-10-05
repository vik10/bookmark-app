import { tagRepository } from ".";
import {
  BookmarkType,
  CreateBookmarkType,
  QueryParamsType,
} from "../../../shared";
import { logger, pool } from "../config";
import { UpdateBookmarkType } from "./bookmarks.type";

export const insertBookmark = async (
  data: CreateBookmarkType & { userId: number },
) => {
  const { title, url, description, userId, tagIds = [] } = data;

  const bookmark = await pool.query(
    "INSERT INTO bookmarks (title,url,description,user_id) VALUES ($1,$2,$3,$4) RETURNING *",
    [title, url, description, userId],
  );

  if (tagIds.length > 0) {
    const bookmarkTagsValue = tagIds
      .map((_, index) => `($1, $${index + 2})`)
      .join(", ");

    await pool.query(
      `INSERT INTO bookmark_tags
     (bookmark_id,tag_id) 
     VALUES ${bookmarkTagsValue}`,
      [bookmark.rows[0].id, ...tagIds],
    );
  }

  return bookmark.rows[0];
};

export const getBookmarksByUserId = async (
  userId: number,
  queryParams: QueryParamsType,
) => {
  const { sort = "", search = "", page, limit } = queryParams;

  const offset = (page - 1) * limit;
  const [sortBy, sortOrder = "desc"] = sort.split(":");

  const allowedSortColumns: Record<string, string> = {
    title: "title",
    created_at: "created_at",
    url: "url",
    id: "id",
  };

  const sortColumn = allowedSortColumns[sortBy] || "created_at";
  const order = sortOrder.toLowerCase() === "asc" ? "ASC" : "DESC";
  const searchPattern = `%${search.trim().toLowerCase()}%`;

  const query = `SELECT * FROM bookmarks
                  WHERE LOWER(title) LIKE $2 
                  AND user_id=$1
                  ORDER BY ${sortColumn} ${order}
                  LIMIT $3
                  OFFSET $4`;
  const bookmarksData = await pool.query(query, [
    userId,
    searchPattern,
    limit,
    offset,
  ]);

  const result = await Promise.all(
    bookmarksData.rows.map((bookmark) =>
      attachTagsToBookmark(bookmark, userId),
    ),
  );

  return result;
};

export const getBookmarkById = async (id: number, userId: number) => {
  const query = `SELECT * FROM bookmarks
                  WHERE id=$1
                  AND user_id=$2`;
  const result = await pool.query(query, [id, userId]);

  const bookmark = result.rows[0]
    ? attachTagsToBookmark(result.rows[0], userId)
    : null;
  return bookmark;
};

export const updateBookmark = async (data: UpdateBookmarkType) => {
  const { title, url, id, userId, tagIds } = data;
  //just to remebr: i m using Transaction phase. As some query might fail so we can handle the sitation where eithr keep all chng on nothign
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const query = `UPDATE bookmarks 
                 SET title=$1,
                     url=$2
                 WHERE id=$3
                 AND user_id=$4
                 RETURNING *`;

    const updatedBookmarkData = await client.query(query, [
      title,
      url,
      id,
      userId,
    ]);
    logger.info({
      updatedBookmarkData: updatedBookmarkData.rows[0],
      tagIdsVal: tagIds,
    });
    if (!updatedBookmarkData.rows[0]) {
      await client.query("ROLLBACK");
      return null;
    }
    if (tagIds !== undefined) {
      logger.info({ tagIds });

      await client.query(
        `
          DELETE FROM bookmark_tags
          WHERE bookmark_id=$1
          `,
        [id],
      );
      if (tagIds.length > 0) {
        const bookmarkTagsValue = tagIds
          .map((_, index) => `($1, $${index + 2})`)
          .join(", ");

        await client.query(
          `
      INSERT INTO bookmark_tags
      (bookmark_id,tag_id)
      VALUES
      ${bookmarkTagsValue}
      `,
          [id, ...tagIds],
        );
      }
    }
    await client.query("COMMIT");

    const updatedBookmark = await attachTagsToBookmark(
      updatedBookmarkData.rows[0],
      userId,
    );
    return updatedBookmark;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const markBookmarkAsRead = async (id: number, userId: number) => {
  const query = `UPDATE bookmarks
                 SET is_read=true
                 WHERE id=$1
                 AND user_id=$2
                 RETURNING *`;
  const result = await pool.query(query, [id, userId]);
  return result.rows[0];
};

export const deleteBookmark = async (id: number, userId: number) => {
  const query = `DELETE FROM bookmarks
                  WHERE id=$1
                  AND user_id=$2`;
  const result = await pool.query(query, [id, userId]);
  return result.rowCount === 1;
};

export const attachTagsToBookmark = async (
  bookmark: BookmarkType,
  userId: number,
) => {
  const existingTags = await tagRepository.getTags(userId);
  const tagLinkedToBookmark = await tagRepository.getTagsByBookmarkId(
    bookmark.id,
  );
  const linkedBookmarkTagIds = tagLinkedToBookmark.map((tag) => tag.tag_id);
  const linkedBookmarkTagIdsSet = new Set(linkedBookmarkTagIds);

  const tags = existingTags.filter((tag) =>
    linkedBookmarkTagIdsSet.has(tag.id),
  );

  return {
    ...bookmark,
    tags: tags.map((tag) => ({
      id: tag.id,
      name: tag.name,
    })),
  };
};
