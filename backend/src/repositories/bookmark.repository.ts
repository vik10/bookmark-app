import { CreateBookmarkType, QueryParamsType } from "../../../shared";
import { logger, pool } from "../config";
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
  const { sort = "", search = "" } = queryParams;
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
                   ORDER BY ${sortColumn} ${order}`;
  const result = await pool.query(query, [userId, searchPattern]);
  return result.rows;
};

export const getBookmarkById = async (id: string) => {
  const result = await pool.query("SELECT * FROM bookmarks WHERE id=$1", [id]);
  return result.rows[0];
};

export const updateBookmark = async (data: UpdateBookmarkType) => {
  const { title, url, id } = data;
  const query = `UPDATE bookmarks 
                 SET title=$1,
                     url=$2
                 WHERE id=$3
                 RETURNING *`;

  const result = await pool.query(query, [title, url, id]);
  return result.rows[0];
};
