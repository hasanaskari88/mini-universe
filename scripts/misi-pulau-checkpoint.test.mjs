import test from "node:test";
import assert from "node:assert/strict";
import { createMissionState } from "../lib/games/misi-pulau-core.mjs";
import { createMissionCheckpoint, restoreMissionCheckpoint, shouldSaveMissionCheckpoint } from "../lib/games/misi-pulau-checkpoint.mjs";
import { createSerialSaveQueue } from "../lib/games/serial-save-queue.mjs";
import { shouldQueueMissionResultSave } from "../lib/games/misi-pulau-result-save.mjs";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const migration = readFileSync(fileURLToPath(new URL("../supabase/migrations/20261224080234_add_misi_pulau_solo_checkpoints.sql", import.meta.url)), "utf8");
const hardeningMigration = readFileSync(fileURLToPath(new URL("../supabase/migrations/20261224080236_harden_misi_pulau_checkpoint_validation.sql", import.meta.url)), "utf8");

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

test("rejects checkpoints on walls or inconsistent victory positions", () => {
  const base = {
    matchId: "123e4567-e89b-42d3-a456-426614174000",
    position: { x: 1, y: 1 }, collectedArtifacts: [], openedGates: [], status: "playing",
  };
  assert.throws(() => restoreMissionCheckpoint(base, "player", createMissionState), /rintangan/);
  assert.throws(() => restoreMissionCheckpoint({
    ...base, position: { x: 2, y: 2 }, collectedArtifacts: ["bintang"], status: "won",
  }, "player", createMissionState), /kemenangan/);
});

test("database checkpoint is one row per player and only writable through authenticated RPC", () => {
  assert.match(migration, /player_id uuid primary key/);
  assert.match(migration, /alter table public\.misi_pulau_progress enable row level security/);
  assert.match(migration, /revoke all on public\.misi_pulau_progress from anon, authenticated, public/);
  assert.match(migration, /auth\.uid\(\)/);
  assert.match(migration, /grant execute on function public\.save_misi_pulau_checkpoint\(jsonb\) to authenticated/);
  assert.match(migration, /grant execute on function public\.get_misi_pulau_checkpoint\(\) to authenticated/);
});

test("database checkpoint validates compact position and milestone identifiers", () => {
  assert.match(migration, /invalid_checkpoint_position/);
  assert.match(migration, /invalid_checkpoint_artifacts/);
  assert.match(migration, /invalid_checkpoint_gates/);
  assert.match(migration, /invalid_checkpoint_status/);
  assert.match(migration, /on conflict \(player_id\) do update/);
});

test("saves sparsely every fifth action and immediately at artifact, gate, or win milestones", () => {
  const previous = createMissionState("cadence", ["player"]);
  const one = { ...previous, seq: 1, position: { x: 1, y: 0 } };
  const four = { ...previous, seq: 4, position: { x: 2, y: 1 } };
  const five = { ...previous, seq: 5, position: { x: 2, y: 2 } };
  assert.equal(shouldSaveMissionCheckpoint(previous, one), false);
  assert.equal(shouldSaveMissionCheckpoint(previous, four), false);
  assert.equal(shouldSaveMissionCheckpoint(previous, five), true);
  assert.equal(shouldSaveMissionCheckpoint(previous, { ...one, openedGates: ["gerbang-1"] }), true);
  assert.equal(shouldSaveMissionCheckpoint(previous, { ...one, artifacts: previous.artifacts.map((item, i) => ({ ...item, collected: i === 0 })) }), true);
  assert.equal(shouldSaveMissionCheckpoint(previous, { ...one, status: "won" }), true);
  assert.equal(shouldSaveMissionCheckpoint(null, previous), true);
});


test("solo and multiplayer clients bind Supabase RPC to its client instance", () => {
  const soloClient = readFileSync(fileURLToPath(new URL("../app/games/misi-pulau/solo-client.tsx", import.meta.url)), "utf8");
  const roomClient = readFileSync(fileURLToPath(new URL("../app/games/misi-pulau/client.tsx", import.meta.url)), "utf8");
  assert.ok(soloClient.includes("}).rpc.bind(supabase);"));
  assert.ok(roomClient.includes("}).rpc.bind(supabase);"));
});


test("database rejects oversized, extra-field, and inconsistent victory checkpoints", () => {
  assert.equal((hardeningMigration.match(/create or replace function/g) ?? []).length, 1);
  assert.equal((hardeningMigration.match(/match_value :=/g) ?? []).length, 1);
  assert.ok(hardeningMigration.trimEnd().endsWith("grant execute on function public.save_misi_pulau_checkpoint(jsonb) to authenticated;"));
  assert.match(hardeningMigration, /pg_column_size\(p_checkpoint\) > 512/);
  assert.match(hardeningMigration, /invalid_checkpoint_size/);
  assert.match(hardeningMigration, /length\(coalesce\(p_checkpoint->>'matchId',''\)\) <> 36/);
  assert.match(hardeningMigration, /jsonb_object_keys\(p_checkpoint\)/);
  assert.match(hardeningMigration, /invalid_checkpoint_shape/);
  assert.match(hardeningMigration, /invalid_checkpoint_victory/);
  assert.match(hardeningMigration, /invalid_checkpoint_finish_state/);
  assert.match(hardeningMigration, /pos->>'x' <> '2'/);
  assert.ok(hardeningMigration.includes("length(coalesce(pos->>'x','')) <> 1"));
  assert.ok(hardeningMigration.includes("length(coalesce(pos->>'y','')) <> 1"));
  assert.ok(hardeningMigration.includes("coalesce(pos->>'x','') !~ '^[0-5]'"));
  assert.ok(hardeningMigration.includes("coalesce(pos->>'y','') !~ '^[0-5]'"));
  assert.match(hardeningMigration, /jsonb_array_length\(artifacts\) <> 3/);
});

test("solo result persistence is scoped to its run and stale responses cannot update a newer journey", () => {
  const soloClient = readFileSync(fileURLToPath(new URL("../app/games/misi-pulau/solo-client.tsx", import.meta.url)), "utf8");
  assert.ok(soloClient.includes('const savedRun=useRef("");'));
  assert.ok(soloClient.includes("savedRun.current===current.matchId"));
  assert.ok(soloClient.includes("savedRun.current=current.matchId"));
  assert.ok(soloClient.includes("runRef.current?.matchId===current.matchId"));
  assert.doesNotMatch(soloClient, /savedResultRef/);
});


test("serial checkpoint queue waits for in-flight writes and preserves latest save order", async () => {
  const writes = [];
  let releaseFirst;
  const firstWrite = new Promise((resolve) => { releaseFirst = resolve; });
  const save = createSerialSaveQueue(async (checkpoint) => {
    writes.push("start:" + checkpoint);
    if (checkpoint === "first") await firstWrite;
    writes.push("done:" + checkpoint);
  });

  const first = save("first");
  const second = save("latest");
  await Promise.resolve();
  assert.deepEqual(writes, ["start:first"]);
  let secondFinished = false;
  void second.then(() => { secondFinished = true; });
  await Promise.resolve();
  assert.equal(secondFinished, false);

  releaseFirst();
  await Promise.all([first, second]);
  assert.deepEqual(writes, ["start:first", "done:first", "start:latest", "done:latest"]);
  assert.equal(secondFinished, true);
});

test("serial checkpoint queue continues after a failed write", async () => {
  const writes = [];
  const save = createSerialSaveQueue(async (checkpoint) => {
    writes.push(checkpoint);
    if (checkpoint === "bad") throw new Error("temporary failure");
  });
  await assert.rejects(save("bad"), /temporary failure/);
  await save("retry");
  assert.deepEqual(writes, ["bad", "retry"]);
});


test("Misi Pulau result retry remains scoped to the same match and marks success only after RPC", () => {
  const soloClient = readFileSync(fileURLToPath(new URL("../app/games/misi-pulau/solo-client.tsx", import.meta.url)), "utf8");
  assert.ok(soloClient.includes("p_run_id:current.matchId"));
  assert.ok(soloClient.includes("savedRun.current=current.matchId"));
  assert.ok(soloClient.includes("if(error)throw error"));
  const gameView = readFileSync(fileURLToPath(new URL("../app/games/misi-pulau/game-view.tsx", import.meta.url)), "utf8");
  assert.match(gameView, /COBA SIMPAN LAGI/);
});

test("HTML games report one completion and the wrapper retries the identical pending run", () => {
  const macan = readFileSync(fileURLToPath(new URL("../public/games/dikejar-macan.html", import.meta.url)), "utf8");
  const circus = readFileSync(fileURLToPath(new URL("../public/games/sirkus-3d.html", import.meta.url)), "utf8");
  const wrapper = readFileSync(fileURLToPath(new URL("../app/games/play/[slug]/page.tsx", import.meta.url)), "utf8");
  const bridge = readFileSync(fileURLToPath(new URL("../public/games/universe-result-bridge.js", import.meta.url)), "utf8");
  for (const game of [macan, circus]) {
    assert.match(game, /if \(resultReported\) return/);
    assert.match(game, /resultReported = true/);
    assert.equal((game.match(/GrisanUniverseResult\?\.submit\(\{/g) ?? []).length, 1);
  }
  assert.match(bridge, /activeSession = \{ slug: value\.slug, sessionId: value\.sessionId \}/);
  assert.match(wrapper, /pendingRef\.current = result/);
  assert.match(wrapper, /handledSessionsRef\.current\.add\(result\.sessionId\)/);
  assert.match(wrapper, /trackSave\(pending\)/);
  assert.match(wrapper, /grisan-universe:game-next-round/);
  assert.match(wrapper, /event\.source !== iframeRef\.current\?\.contentWindow/);
  assert.match(wrapper, /event\.origin !== window\.location\.origin/);
});


test("a newer completed solo run is queued after an older result write settles", () => {
  const older = { matchId: "run-a", status: "won" };
  const newer = { matchId: "run-b", status: "won" };
  const playing = { matchId: "run-b", status: "playing" };
  assert.equal(shouldQueueMissionResultSave(newer, older.matchId, ""), true);
  assert.equal(shouldQueueMissionResultSave(older, older.matchId, ""), false);
  assert.equal(shouldQueueMissionResultSave(newer, older.matchId, newer.matchId), false);
  assert.equal(shouldQueueMissionResultSave(playing, older.matchId, ""), false);
  assert.equal(shouldQueueMissionResultSave(null, older.matchId, ""), false);
});

test("solo result callback suppresses stale errors and drains the latest completed run", () => {
  const soloClient = readFileSync(fileURLToPath(new URL("../app/games/misi-pulau/solo-client.tsx", import.meta.url)), "utf8");
  assert.match(soloClient, /runRef\.current\?\.matchId===current\.matchId\)setResultError/);
  assert.match(soloClient, /shouldQueueMissionResultSave\(runRef\.current,current\.matchId,savedRun\.current\)/);
  assert.match(soloClient, /Promise\.resolve\(\)\.then\(\(\)=>saveResult\(\)\)/);
});
