import test from "node:test";
import assert from "node:assert/strict";
import { createMissionState } from "../lib/games/misi-pulau-core.mjs";
import { createMissionCheckpoint, restoreMissionCheckpoint } from "../lib/games/misi-pulau-checkpoint.mjs";

test("checkpoint stores only resume-critical progress, not turn/event history", () => {
  const state = createMissionState("123e4567-e89b-42d3-a456-426614174000", ["player"]);
  state.position = { x: 3, y: 2 };
  state.artifacts[0].collected = true;
  state.openedGates = ["gerbang-1"];
  const checkpoint = createMissionCheckpoint(state);
  assert.deepEqual(Object.keys(checkpoint).sort(), ["collectedArtifacts", "matchId", "openedGates", "position", "status"]);
  assert.deepEqual(checkpoint.position, { x: 3, y: 2 });
  assert.deepEqual(checkpoint.collectedArtifacts, ["bintang"]);
  assert.deepEqual(checkpoint.openedGates, ["gerbang-1"]);
  assert.equal("seq" in checkpoint, false);
  assert.equal("playerIds" in checkpoint, false);
  assert.equal("challenge" in checkpoint, false);
});

test("restores deterministic solo map, collected artifacts, gates, and status", () => {
  const checkpoint = {
    matchId: "123e4567-e89b-42d3-a456-426614174000",
    position: { x: 3, y: 2 },
    collectedArtifacts: ["bintang", "kompas"],
    openedGates: ["gerbang-1", "gerbang-3"],
    status: "playing",
  };
  const state = restoreMissionCheckpoint(checkpoint, "player", createMissionState);
  assert.equal(state.playerIds.length, 1);
  assert.equal(state.playerIds[0], "player");
  assert.deepEqual(state.position, checkpoint.position);
  assert.deepEqual(state.artifacts.filter((item) => item.collected).map((item) => item.id), checkpoint.collectedArtifacts);
  assert.deepEqual(state.openedGates, checkpoint.openedGates);
  assert.equal(state.status, "playing");
});

test("rejects malformed positions, unknown artifacts, duplicate gates, and invalid status", () => {
  const base = {
    matchId: "123e4567-e89b-42d3-a456-426614174000",
    position: { x: 3, y: 2 }, collectedArtifacts: [], openedGates: [], status: "playing",
  };
  for (const invalid of [
    { ...base, position: { x: 6, y: 2 } },
    { ...base, collectedArtifacts: ["unknown"] },
    { ...base, openedGates: ["gerbang-1", "gerbang-1"] },
    { ...base, status: "active" },
  ]) assert.throws(() => restoreMissionCheckpoint(invalid, "player", createMissionState), /Checkpoint/);
});
