import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

const racingGame = readFileSync(new URL("../supabase/functions/racing-game/index.ts", import.meta.url), "utf8");
const racingLobby = readFileSync(new URL("../supabase/functions/racing-lobby/index.ts", import.meta.url), "utf8");
const roomPage = readFileSync(new URL("../app/lounge/room.tsx", import.meta.url), "utf8");
const roomCatalog = JSON.parse(readFileSync(new URL("../lib/games/room-catalog.json", import.meta.url), "utf8"));

function actionSection(source, action, nextAction) {
  const start = source.indexOf(`if(body.action==="${action}")`);
  assert.notEqual(start, -1, `missing action ${action}`);
  const end = nextAction ? source.indexOf(`if(body.action==="${nextAction}")`, start + 1) : source.length;
  return source.slice(start, end < 0 ? source.length : end);
}


function lobbyActionSection(source, action, nextAction) {
  const start = source.indexOf(`if (action === "${action}")`);
  assert.notEqual(start, -1, `missing lobby action ${action}`);
  const end = nextAction ? source.indexOf(`if (action === "${nextAction}")`, start + 1) : source.length;
  return source.slice(start, end < 0 ? source.length : end);
}

test("Circuit solo and room starts fail closed while inactive", () => {
  assert.match(racingGame, /async function requireActiveCircuit\(admin: any\)/);
  assert.match(racingGame, /eq\("slug","grisan-circuit"\)\.eq\("is_active",true\)/);
  assert.match(actionSection(racingGame, "start", "fail"), /requireActiveCircuit\(admin\)/);
  assert.match(actionSection(racingGame, "start_room", "start"), /requireActiveCircuit\(admin\)/);
  assert.doesNotMatch(actionSection(racingGame, "activate_room", "start_room"), /requireActiveCircuit\(admin\)/);
});

test("an already-started Circuit countdown and attempt can continue after deactivation", () => {
  assert.doesNotMatch(actionSection(racingGame, "activate_room", "start_room"), /requireActiveCircuit\(admin\)/);
  assert.doesNotMatch(actionSection(racingGame, "answer", null), /requireActiveCircuit\(admin\)/);
  assert.match(actionSection(racingGame, "answer", null), /complete_racing_attempt/);
});

test("lobby create, join, and Misi Pulau start check the active game row", () => {
  assert.match(racingLobby, /async function requireActiveRoomGame\(admin: any, slug: string\)/);
  assert.match(racingLobby, /eq\("slug", slug\)\.eq\("is_active", true\)/);
  assert.match(lobbyActionSection(racingLobby, "create", "join"), /requireActiveRoomGame\(admin, gameSlug\)/);
  assert.match(lobbyActionSection(racingLobby, "join", "start_misi_pulau"), /requireActiveRoomGame\(admin, room\.game_slug\)/);
  assert.match(lobbyActionSection(racingLobby, "start_misi_pulau", "finish_misi_pulau"), /requireActiveRoomGame\(admin, "misi-pulau"\)/);
});

test("inactive room games are hidden from room lists without blocking leave", () => {
  assert.match(racingLobby, /visibleRooms = \(rooms \|\| \[\]\)\.filter\(\(room: RoomRow\) => isSelectableRoomGame\(room\.game_slug\)\)/);
  assert.doesNotMatch(lobbyActionSection(racingLobby, "leave", "ready"), /requireActiveRoomGame/);
});

test("Circuit stays disabled in the room selector and the default chooses an enabled game", () => {
  assert.equal(roomCatalog.find((game) => game.slug === "grisan-circuit")?.enabled, false);
  assert.equal(roomCatalog.find((game) => game.slug === "misi-pulau")?.enabled, true);
  assert.match(roomPage, /useState\(\(\) => ROOM_GAME_OPTIONS\.find\(\(game\) => game\.enabled\)\?\.slug \?\? ""\)/);
  assert.match(roomPage, /getRoomGame\("grisan-circuit"\)\?\.enabled \? <Link className="room-solo-button" href="\\/racing">/);
  assert.match(roomPage, /aria-disabled="true">🏎️ BALAPAN SOLO · SEGERA HADIR/);
});
