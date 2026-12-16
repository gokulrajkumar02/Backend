import pg from "pg";
import "dotenv/config";

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: 10,
  idleTimeoutMillis: 20000, // close the idle connection after 20 seconds
  connectionTimeoutMillis: 5000, //for the new request maximum time to wait for a new connection
});

pool.on("connect", () => {
  console.log("PostgreSQL client connected");
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL error:", err);
});

export default pool;
