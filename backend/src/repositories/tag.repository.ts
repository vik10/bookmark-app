import { pool } from "../config/index.js";

export const insterTag = async (name: string, userId: number) => {
  const result = await pool.query(
    `INSERT INTO tags
    (name,user_id)
    VALUES
    ($1,$2)
    RETURNING *`,
    [name, userId],
  );
  return result.rows[0];
};

export const getTags = async (userId: number) => {
  const result = await pool.query(
    `SELECT *
        FROM tags
        WHERE user_id=$1`,
    [userId],
  );
  return result.rows;
};

export const updateTag = async (name: string, userId: number, id: number) => {
  const result = await pool.query(
    `UPDATE tags
     SET name=$1 
     WHERE id=$2
     AND user_id=$3
     RETURNING *`,
    [name, id, userId],
  );
  return result.rows[0];
};

export const deleteTag = async (userId: number, id: number) => {
  const result = await pool.query(
    `DELETE FROM tags
     WHERE user_id=$1 
     AND id=$2
     RETURNING *`,
    [userId, id],
  );
  return result.rowCount === 1;
};

export const getTagsByBookmarkId = async (bookmarkId: number) => {
  const result = await pool.query(
    `SELECT * FROM
     bookmark_tags
     WHERE bookmark_id=$1`,
    [bookmarkId],
  );
  return result.rows;
};

export const getTagIdsByuserId = async (userId: number) => {
  const result = await pool.query(
    `SELECT id FROM
     tags
     WHERE 
    user_id=$1`,
    [userId],
  );
  return result.rows.map((tag) => tag.id);
};

// try {
//   getTagIdsByuserId(1).then((data) => logger.info({ data }));
// } catch {}
