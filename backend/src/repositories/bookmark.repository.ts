import { CreateBookmarkType, QueryParamsType } from "../../../shared";
import { pool } from "../config";
import { UpdateBookmarkType } from "./bookmarks.type";

export const insertBookmark = async (
  data: CreateBookmarkType & { userId: string },
) => {
  const { title, url, description, userId } = data;
  const result = await pool.query(
    "INSERT INTO bookmarks (title,url,description,user_id) VALUES ($1,$2,$3,$4) RETURNING *",
    [title, url, description, userId],
  );
  return result.rows[0];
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
  const result = await pool.query(query, [
    userId,
    searchPattern,
    limit,
    offset,
  ]);
  return result.rows;
};

export const getBookmarkById = async (id: string, userId: number) => {
  const query = `SELECT * FROM bookmarks
                  WHERE id=$1
                  AND user_id=$2`;
  const result = await pool.query(query, [id, userId]);
  return result.rows[0];
};

export const updateBookmark = async (data: UpdateBookmarkType) => {
  const { title, url, id, userId } = data;
  const query = `UPDATE bookmarks 
                 SET title=$1,
                     url=$2
                 WHERE id=$3
                 AND user_id=$4
                 RETURNING *`;

  const result = await pool.query(query, [title, url, id, userId]);
  return result.rows[0];
};

export const markBookmarkAsRead = async (id: string, userId: number) => {
  await pool.query(`ALTER TABLE bookmarks
                      ADD COLUMN IF NOT EXISTS is_read boolean`);

  const query = `UPDATE bookmarks
                 SET is_read=true
                 WHERE id=$1
                 AND user_id=$2
                 RETURNING *`;
  const result = await pool.query(query, [id, userId]);
  return result.rows[0];
};

export const deleteBookmark = async (id: string, userId: number) => {
  const query = `DELETE FROM bookmarks
                  WHERE id=$1
                  AND user_id=$2`;
  const result = await pool.query(query, [id, userId]);
  return result.rowCount === 1;
};
