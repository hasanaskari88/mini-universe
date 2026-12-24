import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const migration = readFileSync(fileURLToPath(new URL(
  "../supabase/migrations/20261224153000_secure_misi_pulau_room_broadcasts.sql",
  import.meta.url,
)), "utf8");

test("room metadata remains read-only and limited to the authenticated member", () => {
  assert.match(migration, /grant select on public\.racing_rooms to authenticated/);
  assert.match(migration, /create policy "room members can read own room metadata"/);
  assert.match(migration, /rp\.player_id = \(select auth\.uid\(\)\)/);
});

test("removes unrestricted room-member Broadcast writes", () => {
  assert.match(migration, /drop policy if exists "room members can send room broadcasts"/);
  assert.doesNotMatch(migration, /create policy "room members can send room broadcasts"/);
});

test("turn actions must identify the authenticated member and an active Misi Pulau room", () => {
  assert.match(migration, /event = 'turn_action'/);
  assert.match(migration, /payload ->> 'actorId' = \(select auth\.uid\(\)\)::text/);
  assert.match(migration, /r\.game_slug = 'misi-pulau'/);
  assert.match(migration, /r\.status = 'starting'/);
  assert.match(migration, /rp\.player_id = \(select auth\.uid\(\)\)/);
});

test("only room members can request a snapshot", () => {
  assert.match(migration, /event = 'sync_request'/);
  assert.match(migration, /payload ->> 'requesterId' = \(select auth\.uid\(\)\)::text/);
});

test("only the authenticated room host can publish state snapshots", () => {
  assert.match(migration, /event = 'state_sync'/);
  assert.match(migration, /payload ->> 'hostPlayerId' = \(select auth\.uid\(\)\)::text/);
  assert.match(migration, /r\.host_player_id = \(select auth\.uid\(\)\)/);
});


test("Misi Pulau room start accepts one player and caps the roster at fifteen", () => {
  const lobby = readFileSync(fileURLToPath(new URL("../supabase/functions/racing-lobby/index.ts", import.meta.url)), "utf8");
  const roomUi = readFileSync(fileURLToPath(new URL("../app/lounge/room.tsx", import.meta.url)), "utf8");
  const gameClient = readFileSync(fileURLToPath(new URL("../app/games/misi-pulau/client.tsx", import.meta.url)), "utf8");
  assert.match(lobby, /room\.players\.length < 1 \|\| room\.players\.length > 15/);
  assert.match(lobby, /Misi Pulau mendukung 1–15 pemain/);
  assert.match(roomUi, /room\.players\.length < 1/);
  assert.match(roomUi, /MULAI MISI \(1–15 PEMAIN\)/);
  assert.match(gameClient, /ids\.length < 1 \|\| ids\.length > 15/);
  assert.match(gameClient, /Misi Pulau mendukung 1–15 pemain/);
});
