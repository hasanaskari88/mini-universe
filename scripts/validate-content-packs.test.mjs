import test from "node:test";
import assert from "node:assert/strict";
import { validateContentPack } from "./validate-content-packs.mjs";

const validPack = () => ({
  schemaVersion: 1,
  packId: "multiplication-basics",
  packVersion: "1.0.0",
  updatedAt: "2026-12-24T00:00:00Z",
  source: "curated",
  items: [{ id: "question-001", prompt: "2 × 3 = ?" }],
});

test("accepts a valid versioned ContentPack", () => {
  assert.deepEqual(validateContentPack(validPack()), []);
});

test("rejects missing metadata and invalid timestamps", () => {
  const pack = validPack();
  delete pack.packId;
  pack.updatedAt = "yesterday";
  const errors = validateContentPack(pack);
  assert.ok(errors.some((error) => error.includes("packId")));
  assert.ok(errors.some((error) => error.includes("updatedAt")));
});

test("rejects duplicate or unstable item IDs", () => {
  const pack = validPack();
  pack.items.push({ id: "question-001" }, { id: "Not Allowed" });
  const errors = validateContentPack(pack);
  assert.ok(errors.some((error) => error.includes("duplicate item id")));
  assert.ok(errors.some((error) => error.includes("stable lowercase ID")));
});

test("rejects unsupported source and non-array items", () => {
  const pack = validPack();
  pack.source = "live-database";
  pack.items = {};
  const errors = validateContentPack(pack);
  assert.ok(errors.some((error) => error.includes("source")));
  assert.ok(errors.some((error) => error.includes("items must be an array")));
});
