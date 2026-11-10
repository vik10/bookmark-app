import { pool } from "../config/index";

export const shareBookmark = async (id: number, shareUserId: number) => {
  const result = await pool.query(
    `INSERT
     INTO 
     bookmark_shares
     (bookmark_id,shared_with_user_id)
     VALUES
     ($1,$2)
     RETURNING
     id
    `,
    [id, shareUserId],
  );
  return result.rows[0];
};

export const getsharedBookmark = async (
  id: number,
  recipientUserId: number,
) => {
  const result = await pool.query(
    `SELECT 
    id,bookmark_id,shared_with_user_id
    FROM
    bookmark_shares
    WHERE
    bookmark_id = $1
    AND
    shared_with_user_id = $2
    `,
    [id, recipientUserId],
  );
  return result.rows[0];
};
