export type MissionAction =
  | { type: "move"; direction: "up" | "down" | "left" | "right" }
  | { type: "answer"; value: number };

export type MissionEvent = {
  matchId: string;
  seq: number;
  actorId: string;
  turnPlayerId?: string;
  actionId: string;
  action: MissionAction;
};

export type MissionState = {
  version: 1;
  matchId: string;
  seq: number;
  playerIds: string[];
  turnIndex: number;
  position: { x: number; y: number };
  walls: [number, number][];
  artifacts: { id: string; x: number; y: number; collected: boolean }[];
  openedGates: string[];
  challenge: { gateId: string; question: string } | null;
  status: "playing" | "won";
};

export function createMissionState(matchId: string, playerIds: string[]): MissionState;
export function applyMissionEvent(state: MissionState, event: MissionEvent): {
  ok: boolean; reason?: string; state: MissionState; turnContinues?: boolean; event?: string;
};
export function getMissionChallenge(matchId: string, gateId: string): { gateId: string; question: string } | null;
export function isMissionAnswerCorrect(matchId: string, gateId: string, value: number): boolean;
export function getMissionLayout(matchId: string): {
  size: number; start: { x: number; y: number }; exit: { x: number; y: number };
  walls: { x: number; y: number }[]; artifacts: { id: string; x: number; y: number }[];
  gates: { id: string; x: number; y: number }[];
};
export function validateMissionEvent(event: unknown, state: MissionState): string | null;
