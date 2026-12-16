import pool from "../config/db.js";

export const checkStatusId = async (statusId) => {
  const client = await pool.connect();
  const query = `select id from todo_status`;
  const status_result = await client.query(query);
  const isValid = status_result.rows.some((row) => row.id === statusId);
  return isValid
};
