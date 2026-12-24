import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

test("lounge has a lightweight decorative pattern overlay", () => {
  const overlay = css.match(/\.online-lounge::before\s*\{([^}]+)\}/);
  assert.ok(overlay, "lounge overlay rule must exist");
  assert.match(overlay[1], /pointer-events:\s*none/);
  assert.match(overlay[1], /z-index:\s*0/);
  assert.match(overlay[1], /radial-gradient/);
  assert.match(overlay[1], /background-size/);
});

test("lounge content stays above the decorative overlay", () => {
  assert.match(css, /\.online-lounge\s*\{[^}]*isolation:\s*isolate/s);
  assert.match(css, /\.online-lounge\s*>\s*\*\s*\{[^}]*z-index:\s*1/s);
});

test("lounge overlay respects reduced-motion preferences", () => {
  assert.match(css, /prefers-reduced-motion:\s*reduce\)[\s\S]*?\.online-lounge::before\s*\{[^}]*animation:\s*none/s);
});
