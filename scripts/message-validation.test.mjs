import test from "node:test";
import assert from "node:assert/strict";
import { normalizeMessageText } from "../supabase/functions/_shared/message-validation.js";

test("trims and collapses whitespace and control characters", () => {
  assert.deepEqual(normalizeMessageText("  Halo\\n\\tteman\\u0000  ", 160), { ok: true, text: "Halo teman" });
});

test("rejects non-string and empty messages", () => {
  assert.deepEqual(normalizeMessageText(null, 160), { ok: false, reason: "empty" });
  assert.deepEqual(normalizeMessageText(" \\n ", 160), { ok: false, reason: "empty" });
});

test("accepts the exact character limit and rejects one over", () => {
  assert.equal(normalizeMessageText("a".repeat(160), 160).ok, true);
  assert.deepEqual(normalizeMessageText("a".repeat(161), 160), { ok: false, reason: "too_long" });
  assert.equal(normalizeMessageText("a".repeat(120), 120).ok, true);
  assert.equal(normalizeMessageText("a".repeat(121), 120).ok, false);
});

test("rejects common URL forms case-insensitively", () => {
  assert.deepEqual(normalizeMessageText("Buka https://example.com", 160), { ok: false, reason: "link" });
  assert.deepEqual(normalizeMessageText("Cek WWW.example.com", 160), { ok: false, reason: "link" });
  assert.equal(normalizeMessageText("Kita bertemu di kelas", 160).ok, true);
});
