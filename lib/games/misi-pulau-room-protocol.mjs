import { validateMissionEvent } from "./misi-pulau-core.mjs";

const ROOM_ID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const MAX_ACTION_BYTES = 1024;
const MAX_SNAPSHOT_BYTES = 4096;
const sameList = (a, b) => Array.isArray(a) && a.length === b.length && a.every((value, index) => value === b[index]);
const isPoint = (value) => value && Number.isInteger(value.x) && Number.isInteger(value.y)
  && value.x >= 0 && value.x < 6 && value.y >= 0 && value.y < 6;

function serializedSize(value) {
  try { return JSON.stringify(value).length; } catch { return Infinity; }
}

export function createMissionActionMessage(roomId, event) {
  return { type: "turn_action", roomId, ...event };
}

export function validateMissionActionMessage(message, { roomId, state }) {
  if (!message || typeof message !== "object" || Array.isArray(message)) return "invalid_message";
  if (serializedSize(message) > MAX_ACTION_BYTES) return "message_too_large";
  if (message.type !== "turn_action" || message.roomId !== roomId || !ROOM_ID.test(roomId)) return "wrong_room";
  const { type: _type, roomId: _roomId, ...event } = message;
  return validateMissionEvent(event, state);
}

export function createMissionSnapshotMessage(roomId, hostPlayerId, state) {
  return { type: "state_sync", roomId, hostPlayerId, matchId: state.matchId, state };
}

export function validateMissionSnapshotMessage(message, {
  roomId, hostPlayerId, matchId, playerIds, lastSeq = -1,
}) {
  if (!message || typeof message !== "object" || Array.isArray(message)) return "invalid_message";
  if (serializedSize(message) > MAX_SNAPSHOT_BYTES) return "snapshot_too_large";
  if (message.type !== "state_sync" || message.roomId !== roomId || !ROOM_ID.test(roomId)) return "wrong_room";
  if (message.hostPlayerId !== hostPlayerId) return "not_host";
  if (message.matchId !== matchId || !message.state || message.state.matchId !== matchId) return "wrong_match";

  const state = message.state;
  if (!Number.isSafeInteger(state.seq) || state.seq < 0 || state.seq <= lastSeq) return "stale_snapshot";
  if (state.version !== 1 || !sameList(state.playerIds, playerIds)
    || !Number.isInteger(state.turnIndex) || state.turnIndex < 0 || state.turnIndex >= playerIds.length) {
    return "invalid_roster_or_turn";
  }
  if (!isPoint(state.position) || !Array.isArray(state.walls) || state.walls.length > 12
    || !state.walls.every((wall) => Array.isArray(wall) && wall.length === 2\n      && Number.isInteger(wall[0]) && Number.isInteger(wall[1])\n      && wall[0] >= 0 && wall[0] < 6 && wall[1] >= 0 && wall[1] < 6)) {
    return "invalid_map";
  }
  if (!Array.isArray(state.artifacts) || state.artifacts.length !== 3
    || !state.artifacts.every((item) => item && typeof item.id === "string"
      && isPoint(item) && typeof item.collected === "boolean")) return "invalid_artifacts";
  if (!Array.isArray(state.openedGates) || !state.openedGates.every((id) =>
    ["gerbang-1", "gerbang-2", "gerbang-3"].includes(id))) return "invalid_gates";
  if (state.challenge !== null && (!state.challenge || typeof state.challenge.gateId !== "string"
    || !["gerbang-1", "gerbang-2", "gerbang-3"].includes(state.challenge.gateId)
    || typeof state.challenge.question !== "string" || state.challenge.question.length > 80)) return "invalid_challenge";
  if (!["playing", "won"].includes(state.status)) return "invalid_status";
  return null;
}
