import test from "node:test";
import assert from "node:assert/strict";
import { ROOM_GAME_OPTIONS, getRoomGame, isSelectableRoomGame } from "../lib/games/room-catalog.mjs";

test("only games that have a working room launch are selectable", () => {
  assert.equal(isSelectableRoomGame("grisan-circuit"), true);
  assert.equal(isSelectableRoomGame("misi-pulau"), false);
  assert.equal(isSelectableRoomGame("unknown-game"), false);
});

test("catalog labels known future room games without enabling them", () => {
  assert.equal(getRoomGame("misi-pulau")?.title, "Misi Pulau");
  assert.equal(getRoomGame("unknown-game"), null);
  assert.equal(ROOM_GAME_OPTIONS.filter((game) => game.enabled).length, 1);
});

test("catalog uses unique stable slugs", () => {
  const slugs = ROOM_GAME_OPTIONS.map((game) => game.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});
