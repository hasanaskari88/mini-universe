export const ROOM_GAME_OPTIONS = [
  {
    slug: "grisan-circuit",
    title: "Grisan Circuit",
    subtitle: "Balapan edukatif bersama",
    emoji: "🏁",
    enabled: true,
  },
  {
    slug: "misi-pulau",
    title: "Misi Pulau",
    subtitle: "Petualangan kerja sama",
    emoji: "🏝️",
    enabled: false,
  },
];

export function getRoomGame(slug) {
  return ROOM_GAME_OPTIONS.find((game) => game.slug === slug) ?? null;
}

export function isSelectableRoomGame(slug) {
  return getRoomGame(slug)?.enabled === true;
}
