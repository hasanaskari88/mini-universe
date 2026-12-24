import ROOM_GAME_OPTIONS from "./room-catalog.json" with { type: "json" };

export { ROOM_GAME_OPTIONS };

export function getRoomGame(slug) {
  return ROOM_GAME_OPTIONS.find((game) => game.slug === slug) ?? null;
}

export function isSelectableRoomGame(slug) {
  return getRoomGame(slug)?.enabled === true;
}
