import type { MissionState } from "./misi-pulau-core.mjs";

export type MissionCheckpoint = {
  matchId: string;
  position: { x: number; y: number };
  collectedArtifacts: string[];
  openedGates: string[];
  status: "playing" | "won";
};

export function createMissionCheckpoint(state: MissionState): MissionCheckpoint;
export function restoreMissionCheckpoint(
  checkpoint: unknown,
  playerId: string,
  createMissionState: (matchId: string, playerIds: string[]) => MissionState
): MissionState;

export function shouldSaveMissionCheckpoint(previous: MissionState | null, next: MissionState): boolean;
