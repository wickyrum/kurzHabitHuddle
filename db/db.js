import Database from "better-sqlite3";
import path from "path";

const db = new Database(path.join(import.meta.dirname, "habits.db"));

db.pragma("jounral_mode = WAL");

db.exec(
  `
    CREATE TABLE IF NOT EXISTS habits (
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    name TEXT NOT NULL, 
    created_by TEXT NOT NULL, 
    created_at  TEXT DEFAULT (datetime('now'))
  ); 

    CREATE TABLE IF NOT EXISTS habit_members (
    habit_id INTEGER NOT NULL,
    user_id TEXT NOT NULL,
    joined_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY (habit_id, user_id),
    FOREIGN KEY (habit_id) REFERENCES habits(id)
  );

    CREATE TABLE IF NOT EXISTS check_in (
    check_in_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL, 
    habit_id INTEGER NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    count INTEGET DEFAULT 0,
    FOREIGN KEY (habit_id, user_id) REFERENCES habit_members(habit_id, user_id)
    );

  `,
);

console.log("✅ Database ready at habits.db");

export default db;
