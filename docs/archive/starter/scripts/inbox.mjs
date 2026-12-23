import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("demo.sqlite", { readOnly: true });
console.table(
  db
    .prepare(
      "SELECT id, service, email, message,status FROM enquiries ORDER BY created DESC LIMIT 20",
    )
    .all(),
);
db.close();
