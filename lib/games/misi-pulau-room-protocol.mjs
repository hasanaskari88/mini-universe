import {
  getMissionChallenge,
  getMissionLayout,
  validateMissionEvent,
} from "./misi-pulau-core.mjs";

const ROOM_ID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const MAX_ACTION_BYTES = 1024;
const MAX_SNAPSHOT_BYTES = 4096;
const GATE_IDS = ["gerbang-1", "gerbang-2", "gerbang-3"];
const SNAPSHOT_KEYS = ["type", "roomId", "hostPlayerId", "matchId", "state"];
const STATE_KEYS = [
  "version", "matchId", "seq", "playerIds", "turnIndex",
  "position", "walls", "artifacts", "openedGates", "challenge", "status",
];

const sameList = (a, b) => Array.isArray(a)
  && a.length === b.length
  && a.every((value, index) => value === b[index]);

const exactKeys = (value, keys) => value && typeof value === "object" && !Array.isArray(value)
  && Object.keys(value).length === keys.length
  && Object.keys(value).every((key) => keys.includes(key));

const isPoint = (value) => value && typeof value === "object" && !Array.isArray(value)
  && exactKeys(value, ["x", "y"])
  && Number.isInteger(value.x) && Number.isInteger(value.y)
  && value.x >= 0 && value.x < 6 && value.y >= 0 && value.y < 6;

function serializedSize(value) {
  try { return JSON.stringify(value).length; } catch { return Infinity; }
}

export function createMissionActionMessage(roomId, event) {
  return { type: "turn_action", roomId, ...event };
}

export function validateMissionActionMessage(message, { roomId, state, hostPlayerId }) {
  if (!message || typeof message !== "object" || Array.isArray(message)) return "invalid_message";
  if (serializedSize(message) > MAX_ACTION_BYTES) return "message_too_large";
  if (message.type !== "turn_action" || message.roomId !== roomId || !ROOM_ID.test(roomId)) return "wrong_room";
  const { type: _type, roomId: _roomId, ...event } = message;
  if (event.turnPlayerId !== undefined && event.actorId !== hostPlayerId) return "delegation_not_host";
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
  if (!exactKeys(message, SNAPSHOT_KEYS)) return "invalid_message_shape";
  if (message.hostPlayerId !== hostPlayerId) return "not_host";
  if (message.matchId !== matchId || !message.state || message.state.matchId !== matchId) return "wrong_match";

  const state = message.state;
  if (!exactKeys(state, STATE_KEYS)) return "invalid_state_shape";
  if (!Number.isSafeInteger(state.seq) || state.seq < 0 || state.seq < lastSeq) return "stale_snapshot";
  if (state.version !== 1 || !sameList(state.playerIds, playerIds)
    || !Number.isInteger(state.turnIndex) || state.turnIndex < 0 || state.turnIndex >= playerIds.length
    || state.playerIds.length < 1 || state.playerIds.length > 15
    || state.playerIds.some((id) => typeof id !== "string" || !id.trim())
    || new Set(state.playerIds).size !== state.playerIds.length) {
    return "invalid_roster_or_turn";
  }

  const layout = getMissionLayout(matchId);
  if (!isPoint(state.position) || !Array.isArray(state.walls)
    || JSON.stringify(state.walls) !== JSON.stringify(layout.walls.map(({ x, y }) => [x, y]))
    || state.walls.some(([x, y]) => x === state.position.x && y === state.position.y)) {
    return "invalid_map";
  }

  if (!Array.isArray(state.artifacts) || state.artifacts.length !== layout.artifacts.length
    || !state.artifacts.every((item, index) => item && exactKeys(item, ["id", "x", "y", "collected"])
      && item.id === layout.artifacts[index].id
      && item.x === layout.artifacts[index].x
      && item.y === layout.artifacts[index].y
      && typeof item.collected === "boolean")) {
    return "invalid_artifacts";
  }

  if (!Array.isArray(state.openedGates) || new Set(state.openedGates).size !== state.openedGates.length
    || !state.openedGates.every((id) => GATE_IDS.includes(id))) {
    return "invalid_gates";
  }

  if (state.challenge !== null) {
    if (!exactKeys(state.challenge, ["gateId", "question"]) || !GATE_IDS.includes(state.challenge.gateId)) {
      return "invalid_challenge";
    }
    const expected = getMissionChallenge(matchId, state.challenge.gateId);
    if (!expected || state.openedGates.includes(state.challenge.gateId)
      || state.challenge.question !== expected.question) return "invalid_challenge";
  }

  if (!["playing", "won"].includes(state.status)) return "invalid_status";
  const allCollected = state.artifacts.every((item) => item.collected);
  const atExit = state.position.x === layout.exit.x && state.position.y === layout.exit.y;
  if ((state.status === "won" && (!allCollected || !atExit || state.challenge !== null))
    || (state.status === "playing" && allCollected && atExit)) return "invalid_finish_state";

  return null;
}

export function canPlayMissionRoom({
  gameStatus, roomStatus, channelReady, authoritativeStateReady, myTurn, offlineTurnAssist,
}) {
  return gameStatus === "playing"
    && roomStatus === "starting"
    && channelReady === true
    && authoritativeStateReady === true
    && (myTurn === true || offlineTurnAssist === true);
}
