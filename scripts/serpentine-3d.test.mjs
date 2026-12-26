import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createQuestion, createInitialSnake, isOppositeDirection, nextHeadPosition, isInsideGrid, hitsSnake, applySnakeStep, isCorrectAnswer, getBestScore, GRID_SIZE } from "../public/games/serpentine-3d-core.mjs";

test("question bank has valid arithmetic and three distinct choices", () => {
  for (let i = 0; i < 24; i++) {
    const q = createQuestion(i);
    assert.equal(q.choices.length, 3);
    assert.equal(new Set(q.choices).size, 3);
    assert.ok(q.choices.includes(q.answer));
    const [left, right] = q.prompt.replace(" = ?", "").split(/[×÷]/).map((v) => Number(v.trim()));
    assert.equal(q.prompt.includes("×") ? left * right : left / right, q.answer);
  }
});
test("question index wraps and invalid index safely selects first fact", () => {
  assert.deepEqual(createQuestion(8), createQuestion(0));
  assert.deepEqual(createQuestion(-1), createQuestion(7));
  assert.deepEqual(createQuestion(Number.NaN), createQuestion(0));
});
test("initial snake is centered, ordered head first, and has three segments", () => {
  const snake = createInitialSnake(), center = Math.floor(GRID_SIZE / 2);
  assert.equal(snake.length, 3);
  assert.deepEqual(snake[0], { x: center, z: center });
  assert.deepEqual(snake[1], { x: center - 1, z: center });
});
test("direction guard rejects only direct reversal", () => {
  assert.equal(isOppositeDirection({ x: 1, z: 0 }, { x: -1, z: 0 }), true);
  assert.equal(isOppositeDirection({ x: 1, z: 0 }, { x: 0, z: 1 }), false);
  assert.equal(isOppositeDirection(null, { x: 1, z: 0 }), false);
});
test("movement, bounds and collision handle tail movement correctly", () => {
  const snake = [{x:2,z:2},{x:1,z:2},{x:1,z:1}];
  assert.deepEqual(nextHeadPosition(snake[0], {x:0,z:1}), {x:2,z:3});
  assert.equal(isInsideGrid({x:0,z:0}), true);
  assert.equal(isInsideGrid({x:GRID_SIZE,z:0}), false);
  assert.equal(hitsSnake({x:1,z:1}, snake, false), false);
  assert.equal(hitsSnake({x:1,z:1}, snake, true), true);
  assert.deepEqual(applySnakeStep(snake,{x:2,z:3}), [{x:2,z:3},{x:2,z:2},{x:1,z:2}]);
  assert.equal(applySnakeStep(snake,{x:2,z:3},true).length, 4);
  assert.equal(applySnakeStep([], {x:1,z:1}).length, 0);
});
test("answer and local best score validation are safe", () => {
  const q = createQuestion(0);
  assert.equal(isCorrectAnswer(q, q.answer), true);
  assert.equal(isCorrectAnswer(q, "wrong"), false);
  assert.equal(getBestScore("27"), 27);
  assert.equal(getBestScore("-3"), 0);
  assert.equal(getBestScore("NaN"), 0);
});
test("3D game is registered, touch accessible, local-only and has no backend calls", async () => {
  const [catalog, html] = await Promise.all([
    readFile(new URL("../app/games/catalog.ts", import.meta.url), "utf8"),
    readFile(new URL("../public/games/serpentine-3d.html", import.meta.url), "utf8"),
  ]);
  assert.match(catalog, /id: "serpentine-3d"/);
  assert.match(catalog, /href: "\/games\/serpentine-3d\.html"/);
  assert.match(catalog, /resultPolicy: "local-only"/);
  assert.match(html, /THREE\.WebGLRenderer/);
  assert.match(html, /\.joy/);
  assert.match(html, /pointerdown/);
  assert.match(html, /ArrowUp/);
  assert.match(html, /localStorage/);
  assert.match(html, /hitsSnake\(next,snake,growNext\)/);
  assert.doesNotMatch(html, /supabase|fetch\(|XMLHttpRequest|GrisanUniverseResult/);
});

test("Serpentine 3D uses recognizable snake character parts and a clear floating apple target", async () => {
 const html=await readFile(new URL("../public/games/serpentine-3d.html",import.meta.url),"utf8");
 assert.match(html,/function makeSnakeSegment/);
 assert.match(html,/SphereGeometry\(\.145/);
 assert.match(html,/SphereGeometry\(\.075/);
 assert.match(html,/MeshStandardMaterial\(\{color:0xff456b\}\)/);
 assert.match(html,/function placeApple/);
 assert.match(html,/new THREE\.Group\(\);apple\.userData\.grid=p/);
 assert.match(html,/TorusGeometry\(\.62/);
 assert.match(html,/userData\.marker/);
 assert.match(html,/mesh\.position\.y=\.55\+Math\.sin/);
 assert.doesNotMatch(html,/supabase|fetch\(|XMLHttpRequest|GrisanUniverseResult/);
});

test("Serpentine winter course has strong snake-to-snow contrast and 3D alpine scenery", async () => {
 const html=await readFile(new URL("../public/games/serpentine-3d.html",import.meta.url),"utf8");
 assert.match(html,/color:0xff7a24/);
 assert.match(html,/color:0xf05228/);
 assert.match(html,/new THREE\.PlaneGeometry\(36,36\)/);
 assert.match(html,/color:0xeaf6ff/);
 assert.match(html,/new THREE\.ConeGeometry\(h\*\.75,h\*1\.8,7\)/);
 assert.match(html,/snowCap/);
 assert.match(html,/mountainMat/);
 assert.match(html,/const driftPositions=\[\[-14,-3\],\[-13,5\]/);
 assert.doesNotMatch(html,/drift\.position\.set\(\(Math\.random\(\)-\.5\)\*30/);
 assert.match(html,/GridHelper\(GRID_SIZE,GRID_SIZE,0x17476d,0x6b9fbe\)/);
 assert.match(html,/arena salju 3D/);
 assert.doesNotMatch(html,/Jelajahi taman 3D/);
});
