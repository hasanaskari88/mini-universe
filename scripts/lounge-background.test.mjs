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


test("room browser uses a restrained dot texture instead of animated starfield", () => {
  const finalStyles = css.slice(css.lastIndexOf("/* Lounge visual correction"));
  assert.match(finalStyles, /\.online-lounge\.room-browser::before\s*\{[^}]*background-size:\s*34px 34px/s);
  assert.match(finalStyles, /\.online-lounge\.room-browser::before\s*\{[^}]*opacity:\s*\.16/s);
  assert.match(finalStyles, /\.online-lounge\.room-browser::before\s*\{[^}]*animation:\s*none/s);
});
test("empty-room guidance and avatar/profile link have explicit high-contrast surfaces", () => {
  assert.match(css, /\.room-browser \.room-empty-state\s*\{[^}]*background:\s*#ffffffd9/s);
  assert.match(css, /\.room-browser \.room-empty-state span\s*\{[^}]*color:\s*#365b76/s);
  assert.match(css, /\.room-browser \.room-browser-profile-link\s*\{[^}]*background:\s*#fff/s);
  assert.match(css, /\.room-browser \.room-browser-profile-link\s*\{[^}]*color:\s*#245b80/s);
});

test("room browser uses one coherent light palette with dark readable text", () => {
  const finalStyles = css.slice(css.lastIndexOf("/* Lounge visual correction"));
  assert.match(finalStyles, /\.online-lounge\.room-browser\s*\{[^}]*linear-gradient\(145deg, #edf7ff 0%, #f5f4ff 52%, #fff8ef 100%\)/s);
  assert.match(finalStyles, /\.room-browser \.room-browser-heading h1\s*\{[^}]*color:\s*#183e5d/s);
});
