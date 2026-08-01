import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config();

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// Function to initialize the table automatically
export async function initDb() {
  const query = `
    CREATE TABLE IF NOT EXISTS users (
      user_id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_login TEXT NOT NULL DEFAULT '',
      user_pass TEXT NOT NULL DEFAULT '',
      fname TEXT NOT NULL,
      lname TEXT NOT NULL,
      gender TEXT NOT NULL,
      user_level INTEGER NOT NULL DEFAULT 0,
      branch_cd TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      registered TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      user_activation_key TEXT NOT NULL DEFAULT '',
      isActive INTEGER NOT NULL DEFAULT 1
    );
  `;
  await db.execute(query);
}

export default db;