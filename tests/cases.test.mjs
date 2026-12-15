import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openStore, submit, lookup, advance } from "../server/store.mjs";
import { validRequest } from "../src/data/intake.js";
const input = {
  service: "price",
  phone: "۰۹۰۰۰۰۰۰۰۰۰",
  city: "محلات",
  payment: "اقساطی",
  area: "۵۰.۵",
  consent: true,
  notes: "private",
};
function setup(t) {
  const dir = mkdtempSync(join(tmpdir(), "stone-"));
  const db = openStore(dir);
  t.after(() => {
    db.close();
    rmSync(dir, { recursive: true });
  });
  return db;
}
test("rejects missing consent, unknown services and invalid inputs", () => {
  assert.ok(validRequest(input));
  for (const patch of [
    { service: "unknown" },
    { consent: false },
    { phone: "09" },
    { city: "" },
    { area: "-2" },
    { payment: "x" },
    { area: "0" },
    { notes: "x".repeat(1201) },
  ])
    assert.equal(validRequest({ ...input, ...patch }), false);
});
test("private intake and separate tracking codes", (t) => {
  const db = setup(t);
  const { code } = submit(db, input);
  assert.notEqual(submit(db, input).code, code);
  assert.equal(lookup(db, "X"), null);
  assert.equal(
    db.prepare("SELECT phone FROM requests WHERE id=1").get().phone,
    "09000000000",
  );
  assert.deepEqual(Object.keys(lookup(db, code)).sort(), [
    "history",
    "service",
    "state",
  ]);
  assert.equal(lookup(db, code).state, "received");
});
test("conflict requires replacement, preserves disclosures and prevents closure by former reviewer", (t) => {
  const db = setup(t);
  const { code } = submit(db, input);
  const step = (state, who) => advance(db, 1, state, who, "disclosed");
  assert.throws(() => step("done", "a"));
  step("review", "a");
  step("conflict", "a");
  assert.throws(() => step("review", "a"));
  assert.throws(() => step("done", "b"));
  step("review", "b");
  assert.throws(() => step("done", "a"));
  step("done", "b");
  const result = lookup(db, code);
  assert.equal(result.state, "done");
  assert.equal(result.history.length, 4);
});
