import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { digits, mobile, validRequest } from "../src/data/intake.js";

export function openStore(folder = process.env.DATA_DIR || "var") {
  mkdirSync(folder, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(folder + "/cases.sqlite");
  db.exec(`PRAGMA busy_timeout=3000;
    CREATE TABLE IF NOT EXISTS requests (
      id INTEGER PRIMARY KEY, code TEXT UNIQUE NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP,
      service TEXT, city TEXT, phone TEXT, area TEXT, payment TEXT, notes TEXT, consent TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS updates (
      seq INTEGER PRIMARY KEY, request_id INTEGER NOT NULL REFERENCES requests(id),
      created TEXT DEFAULT CURRENT_TIMESTAMP, state TEXT, reviewer TEXT, disclosure TEXT);`);
  return db;
}
export function submit(db, data) {
  if (!validRequest(data)) return null;
  const code = randomBytes(12).toString("hex").toUpperCase();
  db.prepare(
    "INSERT INTO requests(code,service,city,phone,area,payment,notes,consent) VALUES(?,?,?,?,?,?,?,?)",
  ).run(
    code,
    data.service,
    data.city.trim(),
    mobile(data.phone),
    digits(data.area),
    data.payment,
    data.notes.trim(),
    "contact-v1",
  );
  return { code };
}
export function lookup(db, code) {
  if (typeof code !== "string" || !/^[A-F0-9]{24}$/.test(code)) return null;
  const result = db
    .prepare(
      `SELECT service, coalesce(state,'received') AS state
    FROM requests LEFT JOIN updates ON requests.id=updates.request_id
    WHERE code=? ORDER BY seq DESC LIMIT 1`,
    )
    .get(code);
  if (!result) return null;
  result.history = db
    .prepare(
      "SELECT state,disclosure FROM updates JOIN requests ON request_id=requests.id WHERE code=? ORDER BY seq",
    )
    .all(code);
  return result;
}
// A conflict pauses review. A replacement must be assigned before completion.
export function advance(db, id, state, reviewer, disclosure) {
  const allowed = {
    received: ["review", "conflict"],
    review: ["conflict", "done"],
    conflict: ["review", "conflict"],
    done: [],
  };
  db.exec("BEGIN IMMEDIATE");
  try {
    const last = db
      .prepare(
        "SELECT * FROM updates WHERE request_id=? ORDER BY seq DESC LIMIT 1",
      )
      .get(id);
    const blocked = db
      .prepare(
        "SELECT 1 FROM updates WHERE request_id=? AND state='conflict' AND reviewer=?",
      )
      .get(id, reviewer);
    if (
      !allowed[last?.state || "received"].includes(state) ||
      !reviewer?.trim() ||
      !disclosure?.trim() ||
      disclosure.length > 400 ||
      (state !== "conflict" && blocked) ||
      (state === "done" && last.reviewer !== reviewer)
    )
      throw Error("Invalid transition or reviewer");
    db.prepare(
      "INSERT INTO updates(request_id,state,reviewer,disclosure) VALUES(?,?,?,?)",
    ).run(id, state, reviewer, disclosure);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
