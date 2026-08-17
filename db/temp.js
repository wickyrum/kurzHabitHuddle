import db from "./db.js";

// 1. Force drop the old, broken tables in the correct order
db.prepare("DROP TABLE IF EXISTS check_in;").run();
db.prepare("DROP TABLE IF EXISTS habit_members;").run();
db.prepare("DROP TABLE IF EXISTS habits;").run();

// 2. Re-create them with the corrected structural rules
db.prepare(
  `
  CREATE TABLE habits (
    id INTEGER PRIMARY KEY AUTOINCREMENT, 
    name TEXT NOT NULL, 
    created_by TEXT NOT NULL, 
    created_at TEXT DEFAULT (datetime('now'))
  );
`,
).run();

db.prepare(
  `
  CREATE TABLE habit_members (
    habit_id INTEGER NOT NULL,
    user_id TEXT NOT NULL,
    joined_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY (habit_id, user_id),
    FOREIGN KEY (habit_id) REFERENCES habits(id)
  );
`,
).run();

db.prepare(
  `
  CREATE TABLE check_in (
    check_in_id INTEGER PRIMARY KEY AUTOINCREMENT,
    habit_id INTEGER NOT NULL,
    user_id TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (habit_id, user_id) REFERENCES habit_members(habit_id, user_id)
  );
`,
).run();

console.log("Database schema successfully recreated!");
