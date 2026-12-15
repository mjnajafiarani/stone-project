import { openStore, advance } from "./store.mjs";
const db = openStore();
const [command, id, state, reviewer, note] = process.argv.slice(2);
if (command === "list")
  console.table(
    db
      .prepare(
        `SELECT id, created, service, city,
  coalesce((SELECT state FROM updates WHERE request_id=id ORDER BY seq DESC LIMIT 1),'received') AS status
  FROM requests ORDER BY id DESC`,
      )
      .all(),
  );
else if (command === "show") {
  console.log(
    db
      .prepare(
        "SELECT created,service,city,phone,area,payment,notes FROM requests WHERE id=?",
      )
      .get(id),
  );
  console.table(
    db.prepare("SELECT * FROM updates WHERE request_id=? ORDER BY seq").all(id),
  );
} else if (command === "set" && /^[a-z0-9_-]{1,40}$/.test(reviewer || ""))
  advance(db, id, state, reviewer, note);
else
  throw Error(
    'Use list, show ID, or set ID review|conflict|done reviewer_id "public disclosure"',
  );
db.close();
