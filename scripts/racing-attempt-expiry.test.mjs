import test from "node:test";
import assert from "node:assert/strict";
import { getStaleAttemptCutoff, RACING_ATTEMPT_IDLE_TIMEOUT_MS } from "../supabase/functions/racing-game/attempt-expiry.mjs";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Circuit idle-attempt timeout is aligned to the two-hour game-session window", () => {
  const now = Date.parse("2026-12-26T12:00:00.000Z");
  assert.equal(RACING_ATTEMPT_IDLE_TIMEOUT_MS, 2 * 60 * 60 * 1000);
  assert.equal(getStaleAttemptCutoff(now), "2026-12-26T10:00:00.000Z");
});

test("Circuit server closes stale solo and room attempts through the existing fail RPC", async () => {
  const handler = await read("../supabase/functions/racing-game/index.ts");
  assert.match(handler, /async function expireStaleAttempts\([\s\S]*?\.eq\("status","active"\)[\s\S]*?\.lt\("updated_at",cutoff\)/);
  assert.match(handler, /admin\.rpc\("fail_racing_attempt"/);
  assert.match(handler, /await syncRoomRaceStatus\(admin,roomId\)/);
  assert.match(handler, /expireStaleAttempts\(admin,\{playerIds:\[userData\.user\.id\]\}\)/);
  assert.match(handler, /expireStaleAttempts\(admin,\{roomId\}\)/);
  assert.equal((handler.match(/expireStaleAttempts\(admin,\{attemptId,playerId:userData\.user\.id\}\)/g) || []).length, 2);
  assert.doesNotMatch(handler, /expireStaleAttempts\(admin,\{attemptId\}\)/);
  assert.match(handler, /if\(filters\.attemptId\)\{if\(!filters\.playerId\)return \[\];query=query\.eq\("id",filters\.attemptId\)\.eq\("player_id",filters\.playerId\);\}/);
  assert.match(handler, /for\(const roomId of affectedRooms\)await syncRoomRaceStatus\(admin,roomId\);\s*if\(closeFailed\)throw new Error/);
  assert.match(handler, /Sesi balapan berakhir karena tidak ada aktivitas selama 2 jam/);
});

test("stale cleanup is request-triggered and does not introduce polling or a new database table", async () => {
  const handler = await read("../supabase/functions/racing-game/index.ts");
  assert.doesNotMatch(handler, /setInterval|setTimeout/);
  assert.doesNotMatch(handler, /from\("racing_attempt_expirations"\)/);
});
