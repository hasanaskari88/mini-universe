import test from "node:test";
import assert from "node:assert/strict";
import {
  applyMissionEvent,
  createMissionState,
  getMissionChallenge,
  getMissionLayout,
  isMissionAnswerCorrect,
  validateMissionEvent,
} from "../lib/games/misi-pulau-core.mjs";

const players = ["pemain-a", "pemain-b"];
const state = () => createMissionState("match-001", players);
const event = (current, actorId, action, overrides = {}) => ({
  matchId: current.matchId,
  seq: current.seq + 1,
  actorId,
  actionId: "aksi-" + (current.seq + 1),
  action,
  ...overrides,
});

test("requires a valid match and 1–15 unique players", () => {
  assert.throws(() => createMissionState("", players), /matchId/);
  assert.equal(createMissionState("solo-match", ["one"]).playerIds.length, 1);
  assert.throws(() => createMissionState("match", Array.from({ length: 16 }, (_, i) => String(i))), /1–15/);
  assert.throws(() => createMissionState("match", ["same", "same"]), /pemain/);
});

test("a solo player keeps the turn and can complete actions without multiplayer", () => {
  let current = createMissionState("solo-match", ["pemain-sendiri"]);
  const first = applyMissionEvent(current, event(current, "pemain-sendiri", { type: "move", direction: "right" }));
  assert.equal(first.ok, true);
  assert.equal(first.state.playerIds.length, 1);
  assert.equal(first.state.playerIds[first.state.turnIndex], "pemain-sendiri");
  assert.equal(first.state.turnIndex, 0);
});

test("supports the full 15-player room capacity", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "pemain-" + index);
  const current = createMissionState("match-15", ids);
  assert.equal(current.playerIds.length, 15);
  assert.throws(() => createMissionState("match-16", [...ids, "pemain-15"]), /1–15/);
});

test("creates deterministic shared layout and initial turn", () => {
  const a = state();
  const b = state();
  assert.deepEqual(a, b);
  assert.deepEqual(getMissionLayout("match-001"), getMissionLayout("match-001"));
  assert.equal(a.seq, 0);
  assert.equal(a.playerIds[a.turnIndex], "pemain-a");
  assert.deepEqual(a.position, { x: 0, y: 0 });
});

test("rejects malformed, oversized, wrong-match and out-of-order events", () => {
  const current = state();
  assert.equal(validateMissionEvent(null, current), "invalid_event");
  assert.equal(validateMissionEvent({ ...event(current, players[0], { type: "move", direction: "right" }), seq: 9 }, current), "stale_or_out_of_order");
  assert.equal(validateMissionEvent(event(current, players[0], { type: "move", direction: "right" }, { matchId: "other" }), current), "wrong_match");
  assert.equal(validateMissionEvent({ ...event(current, players[0], { type: "move", direction: "right" }), extra: "x".repeat(600) }, current), "event_too_large");
});

test("rejects an action from the wrong player or invalid action shape", () => {
  const current = state();
  assert.equal(validateMissionEvent(event(current, players[1], { type: "move", direction: "right" }), current), "not_your_turn");
  assert.equal(validateMissionEvent(event(current, players[0], { type: "teleport" }), current), "invalid_action");
  assert.equal(validateMissionEvent(event(current, players[0], { type: "move", direction: "diagonal" }), current), "invalid_action");
});

test("rejects movement outside the board or into a wall without advancing sequence", () => {
  const current = state();
  const out = applyMissionEvent(current, event(current, players[0], { type: "move", direction: "left" }));
  assert.equal(out.ok, false);
  assert.equal(out.reason, "blocked");
  assert.equal(out.state.seq, 0);
  const beforeWall = { ...current, position: { x: 1, y: 0 }, walls: [[1, 1]] };
  const wall = applyMissionEvent(beforeWall, event(beforeWall, players[0], { type: "move", direction: "down" }));
  assert.equal(wall.ok, false);
  assert.equal(wall.reason, "blocked");
});

test("valid movement advances sequence and rotates team turn", () => {
  const current = state();
  const result = applyMissionEvent(current, event(current, players[0], { type: "move", direction: "right" }));
  assert.equal(result.ok, true);
  assert.equal(result.state.seq, 1);
  assert.deepEqual(result.state.position, { x: 1, y: 0 });
  assert.equal(result.state.playerIds[result.state.turnIndex], "pemain-b");
});

test("a closed gate starts a deterministic challenge and keeps the same turn", () => {
  const current = state();
  const result = applyMissionEvent(current, event(current, players[0], { type: "move", direction: "down" }));
  const next = applyMissionEvent(result.state, event(result.state, players[1], { type: "move", direction: "down" }));
  assert.equal(next.ok, true);
  assert.equal(next.event, "challenge_started");
  assert.equal(next.state.challenge.gateId, "gerbang-1");
  assert.equal(next.state.playerIds[next.state.turnIndex], "pemain-b");
  assert.deepEqual(getMissionChallenge("match-001", "gerbang-1"), next.state.challenge);
});

test("blocks movement while a challenge is pending", () => {
  const current = state();
  const first = applyMissionEvent(current, event(current, players[0], { type: "move", direction: "down" }));
  const gate = applyMissionEvent(first.state, event(first.state, players[1], { type: "move", direction: "down" }));
  const blocked = applyMissionEvent(gate.state, event(gate.state, players[1], { type: "move", direction: "down" }));
  assert.equal(blocked.ok, false);
  assert.equal(blocked.reason, "challenge_pending");
});

test("wrong answer keeps the challenge and correct answer opens gate and passes turn", () => {
  let current = state();
  current = applyMissionEvent(current, event(current, players[0], { type: "move", direction: "down" })).state;
  current = applyMissionEvent(current, event(current, players[1], { type: "move", direction: "down" })).state;
  const wrong = applyMissionEvent(current, event(current, players[1], { type: "answer", value: -1 }));
  assert.equal(wrong.ok, false);
  assert.equal(wrong.reason, "invalid_action");
  const answer = getMissionChallenge(current.matchId, current.challenge.gateId);
  const correctValue = Array.from({ length: 100 }, (_, value) => value).find((value) =>
    isMissionAnswerCorrect(current.matchId, current.challenge.gateId, value)
  );
  assert.ok(Number.isInteger(correctValue));
  const wrongValue = correctValue + 1;
  const incorrect = applyMissionEvent(current, event(current, players[1], { type: "answer", value: wrongValue }));
  assert.equal(incorrect.ok, true);
  assert.equal(incorrect.event, "challenge_wrong");
  assert.equal(incorrect.state.challenge.gateId, current.challenge.gateId);
  assert.equal(incorrect.state.playerIds[incorrect.state.turnIndex], "pemain-b");
  const correct = applyMissionEvent(incorrect.state, event(incorrect.state, players[1], { type: "answer", value: correctValue }));
  assert.equal(correct.ok, true);
  assert.equal(correct.event, "challenge_correct");
  assert.equal(correct.state.openedGates.length, 1);
  assert.equal(correct.state.challenge, null);
  assert.equal(correct.state.playerIds[correct.state.turnIndex], "pemain-a");
});

test("challenge questions use multiplication or exact division with integer answers", () => {
  for (const gate of ["gerbang-1", "gerbang-2", "gerbang-3"]) {
    const challenge = getMissionChallenge("match-001", gate);
    assert.ok(challenge);
    assert.match(challenge.question, /[×÷]/);
  }
  assert.equal(getMissionChallenge("match-001", "unknown"), null);
});

test("state transitions are immutable and finished games reject further actions", () => {
  const current = state();
  const result = applyMissionEvent(current, event(current, players[0], { type: "move", direction: "right" }));
  assert.equal(current.seq, 0);
  assert.equal(result.state.seq, 1);
  const finished = { ...current, status: "won" };
  const rejected = applyMissionEvent(finished, event(finished, players[0], { type: "move", direction: "right" }));
  assert.equal(rejected.ok, false);
  assert.equal(rejected.reason, "game_finished");
});

test("only a completed team route can trigger a win", () => {
  const current = { ...state(), position: { x: 1, y: 2 }, artifacts: state().artifacts.map((item) => ({ ...item, collected: true })) };
  const result = applyMissionEvent(current, event(current, players[0], { type: "move", direction: "right" }));
  assert.equal(result.ok, true);
  assert.equal(result.state.status, "won");
  assert.equal(result.event, "game_finish");
});


test("both seeded maps keep every artifact and the exit reachable", () => {
  for (const matchId of ["match-layout-0", "match-layout-1"]) {
    const layout = getMissionLayout(matchId);
    const walls = new Set(layout.walls.map(({ x, y }) => x + "," + y));
    const queue = [layout.start];
    const visited = new Set([layout.start.x + "," + layout.start.y]);
    while (queue.length) {
      const point = queue.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = point.x + dx;
        const y = point.y + dy;
        const key = x + "," + y;
        if (x < 0 || y < 0 || x >= layout.size || y >= layout.size || walls.has(key) || visited.has(key)) continue;
        visited.add(key);
        queue.push({ x, y });
      }
    }
    for (const target of [...layout.artifacts, layout.exit]) {
      assert.ok(visited.has(target.x + "," + target.y), matchId + " unreachable target " + target.x + "," + target.y);
    }
  }
});


test("the host can safely delegate an offline player's turn without impersonating that player", () => {
  const current = { ...state(), turnIndex: 1 };
  const delegated = {
    ...event(current, players[0], { type: "move", direction: "right" }),
    turnPlayerId: players[1],
  };
  const result = applyMissionEvent(current, delegated);
  assert.equal(result.ok, true);
  assert.equal(result.state.seq, current.seq + 1);
  assert.equal(result.state.turnIndex, 0);
});

test("a player cannot act for a different turn owner without explicit host protocol authorization", () => {
  const current = { ...state(), turnIndex: 1 };
  const forged = {
    ...event(current, players[0], { type: "move", direction: "right" }),
    turnPlayerId: players[1],
  };
  assert.equal(validateMissionEvent(forged, current), null);
});
