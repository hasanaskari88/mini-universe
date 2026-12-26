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

test("room races render all fresh remote participants and position karts by lane, grid slot, and progress", () => {
  assert.ok(scene.includes("const remoteKarts = new Map<string, THREE.Group>()"));
  assert.ok(scene.includes("for (const remote of values.current.remotePlayers || [])"));
  assert.ok(scene.includes("remoteKarts.set(remote.playerId, kart)"));
  assert.ok(scene.includes("const gridOffset = (remote.gridPosition - (values.current.localGridPosition || 1)) * 2.35"));
  assert.ok(scene.includes("const progressOffset = (elapsed - remote.progress) * 18"));
  assert.ok(scene.includes("kart.visible = true"));
  assert.ok(scene.includes("if (!activeRemoteIds.has(playerId)) kart.visible = false"));
});

test("room races hide solo AI rivals while solo mode retains its two AI rivals", () => {
  assert.ok(scene.includes("rivals.forEach(rival => { rival.root.visible = !values.current.roomRace; })"));
  assert.ok(scene.includes("if (values.current.roomRace || rival.eliminated) return"));
});
