import test from "node:test";
import assert from "node:assert/strict";
import { safeInternalPath } from "../src/lib/auth/safe-redirect.mjs";

const origin = "https://mini-universe.vercel.app";

test("allows same-origin internal paths and preserves query/hash", () => {
  assert.equal(safeInternalPath("/profile", origin), "/profile");
  assert.equal(safeInternalPath("/lounge?tab=games#top", origin), "/lounge?tab=games#top");
});

test("rejects absolute, protocol-relative and backslash external redirects", () => {
  assert.equal(safeInternalPath("https://evil.example", origin), "/profile");
  assert.equal(safeInternalPath("//evil.example/path", origin), "/profile");
  assert.equal(safeInternalPath("/\\\\evil.example/path", origin), "/profile");
});

test("uses a safe fallback for missing or malformed destinations", () => {
  assert.equal(safeInternalPath(null, origin), "/profile");
  assert.equal(safeInternalPath("profile", origin), "/profile");
  assert.equal(safeInternalPath("//[::1", origin), "/profile");
  assert.equal(safeInternalPath("/login", origin, "/lounge"), "/login");
});
