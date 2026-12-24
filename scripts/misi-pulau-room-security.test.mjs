import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
const migration = read("../supabase/migrations/20261224153000_secure_misi_pulau_room_broadcasts.sql");
const freeRoam = read("../supabase/migrations/20261224210000_misi_pulau_free_roam_records.sql");

test("room metadata remains read-only and limited to the authenticated member", () => {
  assert.match(migration, /grant select on public\\.racing_rooms to authenticated/);
  assert.match(migration, /create policy "room members can read own room metadata"/);
  assert.match(migration, /rp\\.player_id = \\(select auth\\.uid\\(\\)\\)/);
});
test("removes unrestricted room-member Broadcast writes", () => {
  assert.match(migration, /drop policy if exists "room members can send room broadcasts"/);
  assert.doesNotMatch(migration, /create policy "room members can send room broadcasts"/);
});
test("Grisan Circuit members retain scoped kart-position broadcasts", () => {
  assert.match(migration, /event = 'kart_position'/);
  assert.ok(migration.includes("payload ->> 'playerId' = (select auth.uid())::text"));
  assert.ok(migration.includes("and r.game_slug = 'grisan-circuit'"));
  assert.ok(migration.includes("and r.status in ('starting', 'racing')"));
});
test("free-roam movement and finish broadcasts are scoped to the authenticated room member", () => {
  assert.match(freeRoam, /event = 'player_move'/);
  assert.match(freeRoam, /event = 'player_finished'/);
  assert.match(freeRoam, /payload ->> 'playerId' = \\(select auth\\.uid\\(\\)\\)::text/);
  assert.match(freeRoam, /r\\.game_slug = 'misi-pulau'/);
  assert.match(freeRoam, /rp\\.player_id = \\(select auth\\.uid\\(\\)\\)/);
});
test("only room members can request the legacy snapshot during protocol transition", () => {
  assert.match(migration, /event = 'sync_request'/);
  assert.match(migration, /payload ->> 'requesterId' = \\(select auth\\.uid\\(\\)\\)::text/);
});
test("only the authenticated room host can publish legacy state snapshots during protocol transition", () => {
  assert.match(migration, /event = 'state_sync'/);
  assert.match(migration, /payload ->> 'hostPlayerId' = \\(select auth\\.uid\\(\\)\\)::text/);
  assert.match(migration, /r\\.host_player_id = \\(select auth\\.uid\\(\\)\\)/);
});
test("Misi Pulau room start accepts one player and caps the roster at fifteen", () => {
  const lobby = read("../supabase/functions/racing-lobby/index.ts");
  const roomUi = read("../app/lounge/room.tsx");
  const gameClient = read("../app/games/misi-pulau/client.tsx");
  assert.match(lobby, /room\\.players\\.length < 1 \\|\\| room\\.players\\.length > 15/);
  assert.match(lobby, /Misi Pulau mendukung 1–15 pemain/);
  assert.match(roomUi, /room\\.players\\.length < 1/);
  assert.match(roomUi, /MULAI MISI \\(1–15 PEMAIN\\)/);
  assert.match(gameClient, /currentRoom\\.players\\.length < 1 \\|\\| currentRoom\\.players\\.length > 15/);
});
const resultMigration = read("../supabase/migrations/20261224030119_fix_universe_game_result_idempotency.sql");
const pointLedgerMigration = read("../supabase/migrations/20261221003807_add_player_classes_and_points_history.sql");
const lobbyFunction = read("../supabase/functions/racing-lobby/index.ts");
test("final game result uses a per-player, per-run unique idempotency key", () => {
  assert.match(pointLedgerMigration, /reference_key text unique/);
  assert.match(resultMigration, /event_key := 'universe-game:' \\|\\| caller_id::text \\|\\| ':' \\|\\| p_run_id::text/);
  assert.match(resultMigration, /on conflict\\(reference_key\\) do nothing/);
  assert.match(resultMigration, /get diagnostics inserted_rows = row_count/);
  assert.match(resultMigration, /'duplicate',inserted_rows=0/);
  assert.match(resultMigration, /'pointsAwarded',saved_event\\.points_delta/);
  assert.match(resultMigration, /revoke all on function public\\.record_universe_game_result/);
  assert.match(resultMigration, /to authenticated/);
});
test("Misi Pulau room finish remains host-only and idempotent", () => {
  const finish = lobbyFunction.slice(lobbyFunction.indexOf('if (action === "finish_misi_pulau")'),lobbyFunction.indexOf('if (action === "chat")'));
  assert.match(finish, /room\\.hostPlayerId !== userId/);
  assert.match(finish, /if \\(room\\.status === "finished"\\) return reply\\(\\{ finished: true, duplicate: true \\}\\)/);
  assert.match(finish, /\\.eq\\("status", "starting"\\)\\.select\\("id"\\)\\.maybeSingle\\(\\)/);
  assert.match(finish, /\\.update\\(\\{ status: "finished"/);
});
