import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("HTML Hub Game room migration permits only the existing two games plus current room games", async () => {
  const sql = await read("../supabase/migrations/20261226130000_enable_html_hub_games_in_rooms.sql");
  assert.match(sql, /game_slug in \('grisan-circuit', 'misi-pulau', 'dikejar-macan', 'charlie-sirkus-3d'\)/);
  assert.match(sql, /p_game_slug not in \('grisan-circuit', 'misi-pulau', 'dikejar-macan', 'charlie-sirkus-3d'\)/);
  assert.match(sql, /grant execute on function public\.create_racing_room\(text, uuid, smallint, text\)\s+to service_role/i);
});

test("lobby starts a shared HTML game with one room match id and broadcasts to members", async () => {
  const lobby = await read("../supabase/functions/racing-lobby/index.ts");
  assert.match(lobby, /SELECTABLE_ROOM_GAME_SLUGS = new Set\(\["misi-pulau", "dikejar-macan", "charlie-sirkus-3d"\]\)/);
  const start = lobby.slice(lobby.indexOf('if (action === "start_hub_game_room")'), lobby.indexOf('if (action === "start_misi_pulau")'));
  assert.match(start, /room\.hostPlayerId !== userId/);
  assert.match(start, /room\.players\.length < 2/);
  assert.match(start, /status: "starting", started_at: startedAt, active_match_id: matchId/);
  assert.match(start, /event: "game_start"/);
  assert.match(start, /gameSlug: room\.gameSlug/);
  assert.match(start, /status: "waiting", started_at: null, active_match_id: null/);
});

test("room UI launches both HTML games for all members and offers a manual fallback", async () => {
  const room = await read("../app/lounge/room.tsx");
  assert.match(room, /start_hub_game_room/);
  assert.match(room, /payload\.gameSlug === room\.gameSlug/);
  assert.match(room, /\/games\/play\/" \+ room\.gameSlug/);
  assert.match(room, /MAIN SEKARANG/);
  assert.match(room, /MULAI GAME BERSAMA \(2–15 PEMAIN\)/);
});

test("shared-room game launch reuses the normal one-round result ledger and supports return to Lounge", async () => {
  const page = await read("../app/games/play/[slug]/page.tsx");
  assert.match(page, /launchBySlug\[slug\]/);
  assert.match(page, /params\.get\("roomId"\)/);
  assert.match(page, /setRoomReturnUrl\("\/lounge\/room"\)/);
  assert.match(page, /action: "start", slug/);
  assert.match(page, /action: "complete", sessionId: result\.sessionId, answers: result\.answers/);
  assert.match(page, /Poin permainan berhasil dicatat/);
});

test("room catalog exposes both HTML games as playable shared-room choices", async () => {
  const catalog = JSON.parse(await read("../lib/games/room-catalog.json"));
  for (const slug of ["dikejar-macan", "charlie-sirkus-3d"]) {
    assert.equal(catalog.find((game) => game.slug === slug)?.enabled, true);
  }
});
