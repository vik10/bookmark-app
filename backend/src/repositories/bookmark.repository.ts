import type { PoolClient } from "pg";
import {
  BookmarkType,
  CreateBookmarkType,
  QueryParamsType,
} from "../../../shared/index";
import { pool } from "../config/index";
import { UpdateBookmarkType } from "./bookmarks.type";

export const insertBookmark = async (
  data: CreateBookmarkType & { userId: number },
) => {
  const { title, url, description, priority, userId, tagIds = [] } = data;

  const bookmark = await pool.query(
    `INSERT
     INTO bookmarks
       (title, url, description, priority, user_id)
     VALUES
       ($1, $2, $3, $4, $5)
     RETURNING
       id, priority`,
    [title, url, description, priority, userId],
  );

  if (tagIds.length > 0) {
    await insertBookmarkTags(bookmark.rows[0].id, tagIds);
  }

  return bookmark.rows[0];
};

export const insertBulkBookmarks = async (
  bookmarks: CreateBookmarkType[],
  userId: number,
) => {
  const queryValues: string[] = [];
  const queryParams: unknown[] = [];
  bookmarks.forEach((b, index) => {
    const offSet = index * 5;
    queryValues.push(
      `($${offSet + 1}, $${offSet + 2}, $${offSet + 3}, $${offSet + 4}, $${offSet + 5})`,
    );
    queryParams.push(
      b.title,
      b.url,
      b.description ?? null,
      "medium",
      userId,
    );
  });
  const query = `INSERT
     INTO
     bookmarks
     (title, url, description, priority, user_id)
     VALUES
     ${queryValues.join(", ")}
     RETURNING
     id
    `;
  const result = await pool.query(query, queryParams);
  return result.rows;
};

export const getBookmarksByUserId = async (
  userId: number,
  queryParams: QueryParamsType,
) => {
  const { sort = "", search = "", page, limit, tags } = queryParams;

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

  const conditions = [
    "LOWER(title) LIKE $2",
    "(b.user_id = $1 OR bs.shared_with_user_id = $1)",
  ];
  const values: (string | number | number[])[] = [
    userId,
    searchPattern,
    limit,
    offset,
  ];
  if (tags && tags.length > 0) {
    conditions.push(`EXISTS (
      SELECT 1
      FROM bookmark_tags filter_bt
      WHERE filter_bt.bookmark_id = b.id
        AND filter_bt.tag_id = ANY ($5)
    )`);
    values.push(tags);
  }

  const query = `
                SELECT
                  b.id,
                  b.title,
                  b.url,
                  b.description,
                  b.is_read,
                  b.priority,
                  b.created_at,
                  CASE 
                    WHEN b.user_id = $1 
                    THEN true
                    ELSE false
                    END AS is_owner,
                  CASE
                    WHEN b.user_id = $1
                    THEN NULL
                    ELSE
                      json_build_object(
                        'name', u.name,
                        'email', u.email
                      )
                    END AS owner,
                  COALESCE(
                    json_agg(
                      DISTINCT  jsonb_build_object(
                        'id', t.id,
                        'name', t.name
                      )

                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'::json
                  ) AS tags
                FROM bookmarks b
                LEFT JOIN bookmark_tags bt
                  ON bt.bookmark_id = b.id
                LEFT JOIN tags t
                  ON t.id = bt.tag_id
                LEFT JOIN bookmark_shares bs
                  ON b.id = bs.bookmark_id
                LEFT JOIN users u
                  ON u.id = b.user_id
                WHERE ${conditions.join(" AND ")} 
                GROUP BY b.id, u.name, u.email
                ORDER BY b.${sortColumn} ${order}
                LIMIT $3
                OFFSET $4
               `;
  const bookmarksData = await pool.query(query, values);

  return bookmarksData.rows;
};

export const getBookmarkById = async (id: number, userId: number) => {
  const query = `SELECT
                  b.id,
                  b.title,
                  b.url,
                  b.description,
                  b.is_read,
                  b.priority,
                  CASE
                    WHEN b.user_id = $2
                    THEN TRUE
                    ELSE FALSE
                  END AS is_owner,
                  COALESCE(
                   json_agg(
                      json_build_object(
                          'id',t.id,
                          'name',t.name
                      )
                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'::json
                  ) AS tags 
                 FROM bookmarks b
                 LEFT JOIN bookmark_tags bt
                  ON b.id = bt.bookmark_id
                 LEFT JOIN tags t
                  ON bt.tag_id = t.id
                 LEFT JOIN bookmark_shares bs
                  ON bs.bookmark_id = b.id
                 WHERE b.id = $1
                 AND (b.user_id = $2 OR bs.shared_with_user_id = $2)
                 GROUP BY b.id`;
  const result = await pool.query(query, [id, userId]);

  return result.rows[0];
};

export const updateBookmark = async (data: UpdateBookmarkType) => {
  const { title, url, priority, id, userId, tagIds } = data;
  //just to remebr: i m using Transaction phase. As some query might fail so we can handle the sitation where eithr keep all chng on nothign
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const query = `UPDATE bookmarks
                   SET title = $1,
                       url = $2,
                       priority = $3
                   WHERE id = $4
                     AND user_id = $5
                   RETURNING
                    id,title,url,description,priority`;

    const updatedBookmarkData = await client.query(query, [
      title,
      url,
      priority,
      id,
      userId,
    ]);

    if (!updatedBookmarkData.rows[0]) {
      await client.query("ROLLBACK");
      return null;
    }
    if (tagIds !== undefined) {
      await client.query(
        `DELETE
         FROM bookmark_tags
         WHERE bookmark_id = $1`,
        [id],
      );
      if (tagIds.length > 0) {
        await insertBookmarkTags(id, tagIds, client);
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
                 SET is_read = true
                 WHERE id = $1
                   AND user_id = $2
                 RETURNING
                  id,is_read`;
  const result = await pool.query(query, [id, userId]);
  return result.rows[0];
};

export const deleteBookmark = async (id: number, userId: number) => {
  const query = `DELETE
                 FROM bookmarks
                 WHERE id = $1
                   AND user_id = $2`;
  const result = await pool.query(query, [id, userId]);
  return result.rowCount === 1;
};

export const attachTagsToBookmark = async (
  bookmark: BookmarkType,
  userId: number,
) => {
  const result = await pool.query(
    `SELECT
       tags.id,
       tags.name
     FROM tags
     INNER JOIN bookmark_tags
       ON bookmark_tags.tag_id = tags.id
     WHERE bookmark_tags.bookmark_id = $1
       AND tags.user_id = $2`,
    [bookmark.id, userId],
  );

  return {
    ...bookmark,
    tags: result.rows,
  };
};

const insertBookmarkTags = async (
  bookmarkId: number,
  tagIds: number[],
  client?: PoolClient,
) => {
  const values = tagIds.map((_, index) => `($1, $${index + 2})`).join(", ");
  const query = `
    INSERT
    INTO bookmark_tags
      (bookmark_id, tag_id)
    VALUES
      ${values}`;
  const params = [bookmarkId, ...tagIds];

  if (client) {
    await client.query(query, params);
  } else {
    await pool.query(query, params);
  }
};

export const deleteBulkReadBookmarksByIds = async (
  bookmarkIds: number[],
  userId: number,
) => {
  if (bookmarkIds.length === 0) {
    return [];
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const bookmarks = await client.query(
      `SELECT id
       FROM bookmarks
       WHERE id = ANY($1::int[])
         AND user_id = $2
         AND is_read = true
       FOR UPDATE`,
      [bookmarkIds, userId],
    );

    if (bookmarks.rows.length !== bookmarkIds.length) {
      await client.query("ROLLBACK");
      return [];
    }

    const { rows } = await client.query(
      `DELETE FROM bookmarks
       WHERE id = ANY($1::int[])
         AND user_id = $2
         AND is_read = true
       RETURNING id`,
      [bookmarkIds, userId],
    );

    if (rows.length !== bookmarkIds.length) {
      await client.query("ROLLBACK");
      return [];
    }

    await client.query("COMMIT");
    return rows.map((row) => row.id);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
