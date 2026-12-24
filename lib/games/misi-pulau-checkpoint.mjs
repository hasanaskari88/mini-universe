import { getMissionLayout } from "./misi-pulau-core.mjs";

const ARTIFACT_IDS = new Set(["bintang", "kompas", "mutiara"]);
const GATE_IDS = new Set(["gerbang-1", "gerbang-2", "gerbang-3"]);

export function createMissionCheckpoint(state) {
  if (!state || typeof state.matchId !== "string" || !state.position) {
    throw new TypeError("Kondisi permainan tidak valid");
  }
  return {
    matchId: state.matchId,
    position: { x: state.position.x, y: state.position.y },
    collectedArtifacts: state.artifacts.filter((item) => item.collected).map((item) => item.id),
    openedGates: [...state.openedGates],
    status: state.status,
  };
}

export function restoreMissionCheckpoint(checkpoint, playerId, createMissionState) {
  if (!checkpoint || typeof checkpoint !== "object" || Array.isArray(checkpoint)
    || typeof checkpoint.matchId !== "string" || !/^[0-9a-f-]{36}$/i.test(checkpoint.matchId)
    || !checkpoint.position || !Number.isInteger(checkpoint.position.x)
    || !Number.isInteger(checkpoint.position.y) || checkpoint.position.x < 0
    || checkpoint.position.x > 5 || checkpoint.position.y < 0 || checkpoint.position.y > 5
    || !Array.isArray(checkpoint.collectedArtifacts) || checkpoint.collectedArtifacts.length > 3
    || checkpoint.collectedArtifacts.some((id) => !ARTIFACT_IDS.has(id))
    || new Set(checkpoint.collectedArtifacts).size !== checkpoint.collectedArtifacts.length
    || !Array.isArray(checkpoint.openedGates) || checkpoint.openedGates.length > 3
    || checkpoint.openedGates.some((id) => !GATE_IDS.has(id))
    || new Set(checkpoint.openedGates).size !== checkpoint.openedGates.length
    || !["playing", "won"].includes(checkpoint.status)) {
    throw new TypeError("Checkpoint Misi Pulau tidak valid");
  }
  const layout = getMissionLayout(checkpoint.matchId);
  if (layout.walls.some((wall) => wall.x === checkpoint.position.x && wall.y === checkpoint.position.y)) {
    throw new TypeError("Posisi checkpoint berada di rintangan");
  }
  if (checkpoint.status === "won"
    && (checkpoint.position.x !== layout.exit.x || checkpoint.position.y !== layout.exit.y
      || checkpoint.collectedArtifacts.length !== 3)) {
    throw new TypeError("Status kemenangan checkpoint tidak konsisten");
  }
  const state = createMissionState(checkpoint.matchId, [playerId]);
  state.position = { x: checkpoint.position.x, y: checkpoint.position.y };
  state.artifacts = state.artifacts.map((item) => ({
    ...item,
    collected: checkpoint.collectedArtifacts.includes(item.id),
  }));
  state.openedGates = [...checkpoint.openedGates];
  state.status = checkpoint.status;
  return state;
}

export function shouldSaveMissionCheckpoint(previous, next) {
  if (!previous || !next || previous.matchId !== next.matchId) return true;
  const previousArtifacts = previous.artifacts.filter((item) => item.collected).length;
  const nextArtifacts = next.artifacts.filter((item) => item.collected).length;
  return nextArtifacts > previousArtifacts
    || next.openedGates.length > previous.openedGates.length
    || next.status === "won"
    || (next.seq > 0 && next.seq % 5 === 0);
}
