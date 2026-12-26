import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createTugState, getTugQuestion, startTugRound, buzzIn, submitTugAnswer, WIN_POSITION } from "../public/games/tarik-tambang-3d-core.mjs";

test("question bank arithmetic and choices are valid", () => {
  for (let i = 0; i < 30; i++) {
    const q = getTugQuestion(i);
    assert.equal(q.choices.length, 3);
    assert.equal(new Set(q.choices).size, 3);
    assert.ok(q.choices.includes(q.answer));
    const [a,b] = q.prompt.replace(" = ?", "").split(/[×÷]/).map(x => Number(x.trim()));
    assert.equal(q.prompt.includes("×") ? a*b : a/b, q.answer);
  }
});
test("round starts cleanly and wraps question bank", () => {
  const s = startTugRound(createTugState());
  assert.equal(s.phase, "buzz");
  assert.equal(s.round, 1);
  assert.equal(s.questionIndex, 1);
  assert.equal(startTugRound(s).round, 2);
  assert.deepEqual(getTugQuestion(10), getTugQuestion(0));
});
test("only first valid team can buzz during buzz phase", () => {
  const s = startTugRound(createTugState());
  const red = buzzIn(s, "red");
  assert.equal(red.phase, "answer");
  assert.equal(red.buzzTeam, "red");
  assert.equal(buzzIn(red, "blue"), red);
  assert.equal(buzzIn(s, "green"), s);
});
test("correct answer moves rope one step for the answering team", () => {
  let s = startTugRound(createTugState());
  s = buzzIn(s, "red");
  s = submitTugAnswer(s, "red", s.question.answer);
  assert.equal(s.rope, 1);
  assert.equal(s.phase, "result");
  assert.equal(s.lastResult.correct, true);
  s = startTugRound(s);
  s = buzzIn(s, "blue");
  s = submitTugAnswer(s, "blue", s.question.answer);
  assert.equal(s.rope, 0);
});
test("wrong answer gives one steal chance to opponent; second miss ends round", () => {
  let s = startTugRound(createTugState());
  s = buzzIn(s, "red");
  s = submitTugAnswer(s, "red", -1);
  assert.equal(s.phase, "answer");
  assert.equal(s.buzzTeam, "blue");
  assert.equal(s.stealTeam, "blue");
  const unchanged = submitTugAnswer(s, "red", s.question.answer);
  assert.equal(unchanged, s);
  s = submitTugAnswer(s, "blue", -1);
  assert.equal(s.phase, "result");
  assert.equal(s.lastResult.roundMissed, true);
  assert.equal(s.rope, 0);
});
test("opponent can steal and pull rope on a correct answer", () => {
  let s = startTugRound(createTugState());
  s = buzzIn(s, "red");
  s = submitTugAnswer(s, "red", 0);
  s = submitTugAnswer(s, "blue", s.question.answer);
  assert.equal(s.rope, -1);
  assert.equal(s.lastResult.team, "blue");
});
test("win threshold is bounded and game cannot restart after finish via round helper", () => {
  let s = createTugState();
  for (let i = 0; i < WIN_POSITION; i++) {
    s = startTugRound(s);
    s = buzzIn(s, "red");
    s = submitTugAnswer(s, "red", s.question.answer);
  }
  assert.equal(s.phase, "finished");
  assert.equal(s.winner, "red");
  assert.equal(startTugRound(s), s);
});
test("3D game is registered, touch-ready, and avoids backend traffic", async () => {
  const [catalog, html] = await Promise.all([
    readFile(new URL("../app/games/catalog.ts", import.meta.url), "utf8"),
    readFile(new URL("../public/games/tarik-tambang-3d.html", import.meta.url), "utf8"),
  ]);
  assert.match(catalog, /id: "tarik-tambang-3d"/);
  assert.match(catalog, /href: "\/games\/tarik-tambang-3d\.html"/);
  assert.match(catalog, /playMode: "cooperative"/);
  assert.match(html, /THREE\.WebGLRenderer/);
  assert.match(html, /pointer|click/);
  assert.match(html, /keydown/);
  assert.match(html, /buzzIn/);
  assert.doesNotMatch(html, /supabase|fetch\(|XMLHttpRequest|GrisanUniverseResult/);
});
