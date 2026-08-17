import db from "./db.js";

// 1. Insert the check-in records
const info = db
  .prepare(
    `
  INSERT INTO habits (name, created_by)
  VALUES (?, ?)
`,
  )
  .run("drake", "vikram");

console.log("Inserted check-in with id:", info.lastInsertRowid);

// 2. Fixed: Changed column name from 'id' to 'check_in_id'
const habit = db
  .prepare("SELECT * FROM check_in WHERE check_in_id = ?")
  .get(info.lastInsertRowid);

console.log(habit);
