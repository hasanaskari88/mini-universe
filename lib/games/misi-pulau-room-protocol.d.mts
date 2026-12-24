import type { MissionEvent, MissionState } from "./misi-pulau-core.mjs";

export function createMissionActionMessage(roomId: string, event: MissionEvent): Record<string, unknown>;
export function validateMissionActionMessage(message: unknown, context: { roomId: string; state: MissionState }): string | null;
export function createMissionSnapshotMessage(roomId: string, hostPlayerId: string, state: MissionState): Record<string, unknown>;
export function validateMissionSnapshotMessage(message: unknown, context: {
  roomId: string; hostPlayerId: string; matchId: string; playerIds: string[]; lastSeq?: number;
}): string | null;

export function canPlayMissionRoom(context: {
  gameStatus: string | undefined;
  roomStatus: string;
  channelReady: boolean;
  authoritativeStateReady: boolean;
  hostOnline: boolean;
  myTurn: boolean;
  offlineTurnAssist: boolean;
}): boolean;
