export type RoomGame = {
  slug: string;
  title: string;
  subtitle: string;
  emoji: string;
  enabled: boolean;
};

export const ROOM_GAME_OPTIONS: readonly RoomGame[];
export function getRoomGame(slug: string): RoomGame | null;
export function isSelectableRoomGame(slug: string): boolean;
