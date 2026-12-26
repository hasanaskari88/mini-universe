import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("HTML Hub Game room migration permits only the existing two games plus current room games", async () => {
  const sql = await read("../supabase/migrations/20261226045746_enable_html_hub_games_in_rooms.sql");
  assert.match(sql, /game_slug in \('grisan-circuit', 'misi-pulau', 'dikejar-macan', 'charlie-sirkus-3d'\)/);
  assert.match(sql, /p_game_slug not in \('grisan-circuit', 'misi-pulau', 'dikejar-macan', 'charlie-sirkus-3d'\)/);
  assert.match(sql, /grant execute on function public\.create_racing_room\(text, uuid, smallint, text\)\s+to service_role/i);
});

test("lobby starts a shared HTML game with one room match id and broadcasts to members", async () => {
  const lobby = await read("../supabase/functions/racing-lobby/index.ts");
  assert.match(lobby, /SELECTABLE_ROOM_GAME_SLUGS = new Set\(\["grisan-circuit", "misi-pulau", "dikejar-macan", "charlie-sirkus-3d"\]\)/);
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
  assert.match(page, /setRoomReturnUrl\("\/lounge"\)/);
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

test("HTML games record partial or zero-answer rounds when the player is caught before finishing all quiz stops", async () => {
  const [macan, circus, bridge, page, edge, migration] = await Promise.all([
    read("../public/games/dikejar-macan.html"),
    read("../public/games/sirkus-3d.html"),
    read("../public/games/universe-result-bridge.js"),
    read("../app/games/play/[slug]/page.tsx"),
    read("../supabase/functions/universe-games/index.ts"),
    read("../supabase/migrations/20261226052000_allow_partial_html_game_results.sql"),
  ]);

  assert.match(macan, /function reportUniverseResult\(\) \{\s*if \(resultReported\) return;/);
  assert.match(circus, /function reportUniverseResult\(\) \{\s*if \(resultReported\) return;/);
  assert.match(bridge, /result\.answers\.length > 5/);
  assert.match(page, /value\.answers\.length > 5/);
  assert.match(edge, /answers\.length > 20/);
  assert.match(migration, /jsonb_array_length\(p_answers\) > target\.total_questions/);
  assert.match(migration, /if answer_value is not null then/);
  assert.match(migration, /reward_points := correct_total \* target\.points_per_correct/);
  assert.match(migration, /if target\.status = 'completed' then/);
  assert.match(migration, /'duplicate', true/);
  assert.match(migration, /'duplicate', false/);
});

test("partial answer arrays still preserve the five-question denominator and idempotent session completion", async () => {
  const migration = await read("../supabase/migrations/20261226052000_allow_partial_html_game_results.sql");
  assert.match(migration, /'totalQuestions', target\.total_questions/);
  assert.match(migration, /'universe-game:' \|\| target\.id::text/);
  assert.match(migration, /on conflict \(reference_key\) do nothing/);
  assert.match(migration, /for update/);
});
