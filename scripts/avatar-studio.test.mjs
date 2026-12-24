import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const model = read("../app/components/avatar-model.ts");
const editor = read("../app/components/avatar-customizer.tsx");
const action = read("../app/profile/actions.ts");
const thumbnail = read("../app/components/avatar-thumbnail.tsx");

const wearableOptions = ["none", "scarf", "backpack", "wings", "necklace", "armband", "utility-belt"];

test("wearable accessory slot stays synchronized across editor, model, save allowlist, and thumbnail", () => {
  assert.match(model, /wearable\?:\s*"none"[\s\S]*?"utility-belt"/);
  assert.match(model, /wearable:\s*"none"/);
  assert.match(model, /c\.wearable\s*\?\?\s*"none"/);
  for (const option of wearableOptions) {
    assert.ok(editor.includes(`["${option}"`), `editor is missing ${option}`);
    assert.ok(action.includes(`"${option}"`), `server allowlist is missing ${option}`);
    assert.ok(thumbnail.includes(`c.wearable === "${option}"`) || option === "none", `thumbnail is missing ${option}`);
    if (option !== "none") assert.ok(model.includes(`wearable === "${option}"`), `3D model is missing ${option}`);
  }
});

test("preview rotation supports pointer drag, capture, cancellation, and accessible reset controls", () => {
  assert.match(editor, /rotation\s*=\s*useRef\(0\)/);
  assert.match(editor, /onPointerDown=/);
  assert.match(editor, /setPointerCapture\(event\.pointerId\)/);
  assert.match(editor, /onPointerMove=/);
  assert.match(editor, /onPointerCancel=/);
  assert.match(editor, /rotation\.current\s*=\s*0/);
  assert.match(editor, /Putar avatar ke kiri/);
  assert.match(editor, /Putar avatar ke kanan/);
  assert.match(editor, /avatar\.rotation\.y\s*=\s*rotation\.current/);
  assert.doesNotMatch(editor, /Math\.sin\(performance\.now\(\)\s*\*\s*0\.0004\)/);
});

test("second accessory slot remains optional for old saved avatar configurations", () => {
  assert.match(model, /wearable\?:/);
  assert.match(model, /const wearable = c\.wearable \?\? "none"/);
  assert.match(editor, /\.\.\.DEFAULT_AVATAR_CONFIG, \.\.\.initialConfig/);
  assert.match(thumbnail, /\.\.\.DEFAULT_AVATAR_CONFIG, \.\.\.presets\[avatarKey\], \.\.\.config/);
});
