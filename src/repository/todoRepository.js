import pool from "../config/db.js";

export const findStatus = async () => {
  const query = `SELECT * FROM todo_status`;
  const result = await pool.query(query);

  return result.rows;
};

export const findTags = async () => {
  const query = `SELECT id,tag FROM todos`;
  const result = await pool.query(query);

  return result.rows;
};

export const createTodo = async (task, tag, status) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const values = [task, tag, status];

    const query = `
      INSERT INTO todos (title, tag, status)
      VALUES ($1, $2, $3)
      RETURNING *
    `;

    const result = await client.query(query, values);

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const findTodo = async (search, tag, status) => {
  const client = await pool.connect();

  try {
    const conditions = [];
    const values = [];

    if (search) {
      values.push(`%${search}%`);

      conditions.push(`
        (
          todos.title ILIKE $${values.length}
          OR todos.tag ILIKE $${values.length}
        )
      `);
    }

    if (status) {
      values.push(status);
      conditions.push(`todos.status = $${values.length}`);
    }

    if (tag) {
      values.push(`%${tag}%`);
      conditions.push(`todos.tag ILIKE $${values.length}`);
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const query = `
      SELECT
        todos.*,
        todo_status.name AS status_name
      FROM todos
      LEFT JOIN todo_status
        ON todos.status = todo_status.id
      ${whereClause}
      ORDER BY todos.title ASC
    `;

    const result = await client.query(query, values);

    return result.rows;
  } finally {
    client.release();
  }
};

export const removeTodo = async (id) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const query = `DELETE FROM todos WHERE id = $1 RETURNING *`;

    const result = await client.query(query, [id]);

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");
      return null;
    }

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const patchTodoRepository = async (id, data) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(data)) {
      values.push(value);
      fields.push(`${key} = $${values.length}`);
    }

    values.push(id);

    const query = `
      UPDATE todos
      SET ${fields.join(", ")}
      WHERE id = $${values.length}
      RETURNING *
    `;

    const result = await client.query(query, values);

    await client.query("COMMIT");
    return result.rows[0] || null;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } 
  
  finally {
    client.release();
  }
};
