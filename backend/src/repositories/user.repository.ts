import { pool } from "../config/index";

export const createUser = async (
  name: string,
  email: string,
  password: string,
) => {
  const result = await pool.query(
    `INSERT INTO 
      users 
     (name, password_hash, email) 
     VALUES ($1, $2, $3) 
     RETURNING id,name,email`,
    [name, password, email],
  );
  return result.rows[0];
};

export const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    `SELECT 
     id,name,email,password_hash 
     FROM users 
     WHERE 
     email = $1`,
    [email],
  );

  return result.rows[0];
};

export const findUserById = async (userId: number) => {
  const result = await pool.query(
    "SELECT id,name,email FROM users WHERE id=$1",
    [userId],
  );
  return result.rows[0];
};
