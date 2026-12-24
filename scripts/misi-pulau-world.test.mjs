import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
const world = read("../app/games/misi-pulau/world.tsx");
const room = read("../app/games/misi-pulau/client.tsx");
const solo = read("../app/games/misi-pulau/solo-client.tsx");

test("Misi Pulau renders a real Three.js island and reuses the Universe 3D avatar model", () => {
  assert.match(world, /from "three"/);
  assert.match(world, /buildAvatarModel/);
  assert.match(world, /CylinderGeometry/);
  assert.match(world, /PerspectiveCamera/);
  assert.match(world, /WebGLRenderer/);
  assert.match(world, /worldPoint\(current\.position\.x, current\.position\.y\)/);
});

test("3D island scene represents obstacles, collectibles, gates, and the exit", () => {
  assert.match(world, /current\.walls/);
  assert.match(world, /current\.artifacts/);
  assert.match(world, /current\.openedGates/);
  assert.match(world, /TorusGeometry/);
  assert.match(world, /"gerbang-3"/);
  assert.match(world, /worldPoint\(2, 2\)/);
});

test("keyboard navigation is routed through the existing validated mission actions", () => {
  assert.match(world, /arrowup: "up"/);
  assert.match(world, /arrowdown: "down"/);
  assert.match(world, /moveRef\.current\(direction\)/);
  assert.match(room, /onMove=\{direction\s*=>\s*void submitAction\(\{\s*type:\s*"move",\s*direction\s*\}\)\}/);
  assert.match(solo, /onMove=\{direction\s*=>\s*void submitAction\(\{\s*type:\s*"move",\s*direction\s*\}\)\}/);
});

test("room and solo modes both use the 3D world instead of the old 2D tile board", () => {
  assert.match(room, /import MisiPulauWorld from "\.\/world"/);
  assert.match(solo, /import MisiPulauWorld from "\.\/world"/);
  assert.doesNotMatch(room, /className="misi-pulau-board"/);
  assert.doesNotMatch(solo, /className="misi-pulau-board"/);
});

test("room host is not blocked by its own presence propagation and guest sync retries automatically", () => {
  const playGate = room.slice(room.indexOf("const canPlay ="), room.indexOf("const layout ="));
  assert.doesNotMatch(playGate, /hostOnline/);
  assert.match(room, /syncRetryTimer = setInterval/);
  assert.match(room, /authoritativeStateReadyRef\.current/);
  assert.match(room, /clearInterval\(syncRetryTimer\)/);
  assert.match(room, /pendingActionRetryTimerRef\.current = setInterval/);
  assert.match(room, /clearInterval\(pendingActionRetryTimerRef\.current\)/);
  assert.doesNotMatch(room, /Sinkronisasi permainan terganggu\. Host perlu menyambungkan ulang\./);
});

test("snapshot ACK failure is treated as transient and does not discard the host's saved state", () => {
  assert.match(room, /sessionStorage\.setItem\("misi-pulau:/);
  assert.match(room, /automatically request it again|automatically request it again/i);
  assert.match(room, /for \(let attempt = 0; attempt < 2; attempt\+\+\)/);
});


test("Misi Pulau uses an immersive full-screen stage and icon-driven popup minimap", () => {
 assert.match(room,/misi-pulau-fullscreen-stage/); assert.match(solo,/misi-pulau-fullscreen-stage/);
 assert.match(room,/aria-label="Buka peta mini"/); assert.match(solo,/aria-label="Buka peta mini"/);
 assert.match(room,/misi-pulau-minimap/); assert.match(solo,/misi-pulau-minimap/);
});
test("3D island uses continuous ground and a third-person follow camera", () => {
 assert.match(world,/cameraTarget\.set\(avatar\.position\.x \+ 9\.5/);
 assert.match(world,/camera\.position\.lerp\(cameraTarget/);
 assert.match(world,/Continuous terrain/); assert.doesNotMatch(world,/mapTile/);
});
