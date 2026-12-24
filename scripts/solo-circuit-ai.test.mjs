import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const scene = readFileSync(fileURLToPath(new URL("../app/components/three-racing-scene.tsx", import.meta.url)), "utf8");
const racePage = readFileSync(fileURLToPath(new URL("../app/racing/page.tsx", import.meta.url)), "utf8");

test("solo Circuit shows two local AI rivals without creating remote players", () => {
  assert.match(scene, /const rivals = \[/);
  assert.match(scene, /pace: 0\.42/);
  assert.match(scene, /pace: 0\.62/);
  assert.match(scene, /rivals\.forEach\(r => \{ r\.root\.scale\.setScalar\(\.86\); r\.root\.position\.z = r\.z; scene\.add\(r\.root\); \}\)/);
  assert.match(scene, /rivals\.forEach\(rival => \{ rival\.root\.visible = !values\.current\.roomRace; \}\)/);
  assert.match(racePage, /roomRace=\{raceMode\}/);
});

test("room Circuit keeps AI rivals hidden and uses real room participants", () => {
  assert.match(scene, /if \(values\.current\.roomRace \|\| rival\.eliminated\) return/);
  assert.match(scene, /values\.current\.remotePlayers \|\| \[\]/);
});
