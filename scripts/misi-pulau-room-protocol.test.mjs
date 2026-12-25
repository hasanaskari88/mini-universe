import test from "node:test";
import assert from "node:assert/strict";
import { createMissionState } from "../lib/games/misi-pulau-core.mjs";
import {
  createMissionActionMessage,
  createMissionSnapshotMessage,
  validateMissionActionMessage,
  validateMissionSnapshotMessage,
} from "../lib/games/misi-pulau-room-protocol.mjs";
import { getFinishedRoomPlayerIds } from "../lib/games/misi-pulau-room-presence.mjs";

const roomId = "12345678-1234-4234-8234-123456789abc";
const hostId = "pemain-a";
const players = ["pemain-a", "pemain-b"];
const state = () => createMissionState("match-uuid-001", players);
const action = (current, actorId = hostId) => ({
  matchId: current.matchId,
  seq: current.seq + 1,
  actorId,
  actionId: "action-" + (current.seq + 1),
  action: { type: "move", direction: "right" },
});

test("action message preserves the core event and binds it to one room", () => {
  const current = state();
  const message = createMissionActionMessage(roomId, action(current));
  assert.equal(validateMissionActionMessage(message, { roomId, state: current }), null);
  assert.equal(validateMissionActionMessage(message, {
    roomId: roomId.replace("a", "b"), state: current,
  }), "wrong_room");
});

test("action message rejects malformed, oversized, wrong-room, wrong-turn and stale payloads", () => {
  const current = state();
  const base = createMissionActionMessage(roomId, action(current));
  assert.equal(validateMissionActionMessage(null, { roomId, state: current }), "invalid_message");
  assert.equal(validateMissionActionMessage(base, { roomId: "not-a-uuid", state: current }), "wrong_room");
  assert.equal(validateMissionActionMessage({ ...base, extra: "x".repeat(1200) }, {
    roomId, state: current,
  }), "message_too_large");
  assert.equal(validateMissionActionMessage({ ...base, actorId: players[1] }, {
    roomId, state: current,
  }), "not_your_turn");
  assert.equal(validateMissionActionMessage({ ...base, seq: 4 }, {
    roomId, state: current,
  }), "stale_or_out_of_order");
  assert.equal(validateMissionActionMessage({ ...base, matchId: "another-match" }, {
    roomId, state: current,
  }), "wrong_match");
});

test("snapshot message accepts a newer host snapshot for the exact roster", () => {
  const current = state();
  const message = createMissionSnapshotMessage(roomId, hostId, current);
  assert.equal(validateMissionSnapshotMessage(message, {
    roomId, hostPlayerId: hostId, matchId: current.matchId, playerIds: players,
  }), null);
});

test("snapshot rejects wrong room, non-host, wrong match and stale sequence", () => {
  const current = state();
  const message = createMissionSnapshotMessage(roomId, hostId, current);
  const context = { roomId, hostPlayerId: hostId, matchId: current.matchId, playerIds: players };
  assert.equal(validateMissionSnapshotMessage({
    ...message, roomId: "87654321-1234-4234-8234-123456789abc",
  }, context), "wrong_room");
  assert.equal(validateMissionSnapshotMessage({
    ...message, hostPlayerId: players[1],
  }, context), "not_host");
  assert.equal(validateMissionSnapshotMessage({ ...message, matchId: "other" }, context), "wrong_match");
  assert.equal(validateMissionSnapshotMessage(message, { ...context, lastSeq: 1 }), "stale_snapshot");
  assert.equal(validateMissionSnapshotMessage(message, { ...context, lastSeq: 0 }), null);
});

test("snapshot rejects roster drift and malformed state structures", () => {
  const current = state();
  const message = createMissionSnapshotMessage(roomId, hostId, current);
  const context = { roomId, hostPlayerId: hostId, matchId: current.matchId, playerIds: players };
  assert.equal(validateMissionSnapshotMessage(message, {
    ...context, playerIds: [...players].reverse(),
  }), "invalid_roster_or_turn");
  assert.equal(validateMissionSnapshotMessage({
    ...message, state: { ...current, position: { x: 99, y: 0 } },
  }, context), "invalid_map");
  assert.equal(validateMissionSnapshotMessage({
    ...message, state: { ...current, walls: [null] },
  }, context), "invalid_map");
  assert.equal(validateMissionSnapshotMessage({
    ...message, state: { ...current, artifacts: [] },
  }, context), "invalid_artifacts");
  assert.equal(validateMissionSnapshotMessage({
    ...message, state: { ...current, artifacts: current.artifacts.map((item) => ({ ...item, x: 99 })) },
  }, context), "invalid_artifacts");
  assert.equal(validateMissionSnapshotMessage({
    ...message, state: { ...current, status: "racing" },
  }, context), "invalid_status");
});

test("snapshot rejects unknown state fields and prevents challenge answer leakage", () => {
  const current = state();
  const context = { roomId, hostPlayerId: hostId, matchId: current.matchId, playerIds: players };
  const message = createMissionSnapshotMessage(roomId, hostId, current);
  assert.equal(validateMissionSnapshotMessage({
    ...message, debug: true,
  }, context), "invalid_message_shape");
  assert.equal(validateMissionSnapshotMessage({
    ...message, state: { ...current, debug: true },
  }, context), "invalid_state_shape");
  assert.equal(validateMissionSnapshotMessage({
    ...message,
    state: { ...current, challenge: { gateId: "gerbang-1", question: "2 × 3 = ?", answer: 6 } },
  }, context), "invalid_challenge");
});

test("snapshot accepts the complete 15-player room roster", () => {
  const ids = Array.from({ length: 15 }, (_, index) => "pemain-" + index);
  const current = createMissionState("match-15-player", ids);
  const message = createMissionSnapshotMessage(roomId, ids[0], current);
  assert.equal(validateMissionSnapshotMessage(message, {
    roomId, hostPlayerId: ids[0], matchId: current.matchId, playerIds: ids,
  }), null);
});

test("snapshot size is bounded before accepting remote state", () => {
  const current = state();
  const message = createMissionSnapshotMessage(roomId, hostId, {
    ...current, unexpected: "x".repeat(5000),
  });
  assert.equal(validateMissionSnapshotMessage(message, {
    roomId, hostPlayerId: hostId, matchId: current.matchId, playerIds: players,
  }), "snapshot_too_large");
});

test("snapshot accepts a one-player room roster", () => {
  const ids = [hostId];
  const current = createMissionState("match-solo-room", ids);
  const message = createMissionSnapshotMessage(roomId, hostId, current);
  assert.equal(validateMissionSnapshotMessage(message, {
    roomId, hostPlayerId: hostId, matchId: current.matchId, playerIds: ids,
  }), null);
});

test("room actions depend on an active channel and authoritative snapshot, not presence echo", async () => {
  const { canPlayMissionRoom } = await import("../lib/games/misi-pulau-room-protocol.mjs");
  const ready = {
    gameStatus: "playing",
    roomStatus: "starting",
    channelReady: true,
    authoritativeStateReady: true,
    hostOnline: true,
    myTurn: true,
    offlineTurnAssist: false,
  };
  assert.equal(canPlayMissionRoom(ready), true);
  assert.equal(canPlayMissionRoom({ ...ready, authoritativeStateReady: false }), false);
  assert.equal(canPlayMissionRoom({ ...ready, roomStatus: "finished" }), false);
  assert.equal(canPlayMissionRoom({ ...ready, roomStatus: "waiting" }), false);
  assert.equal(canPlayMissionRoom({ ...ready, channelReady: false }), false);
  assert.equal(canPlayMissionRoom({ ...ready, hostOnline: false }), true);
  assert.equal(canPlayMissionRoom({ ...ready, myTurn: false }), false);
  assert.equal(canPlayMissionRoom({ ...ready, myTurn: false, offlineTurnAssist: true }), true);
  assert.equal(canPlayMissionRoom({ ...ready, gameStatus: "won" }), false);
});


test("only the room host may delegate an offline player's turn", () => {
  const current = { ...state(), turnIndex: 1 };
  const delegated = createMissionActionMessage(roomId, {
    ...action(current, hostId),
    turnPlayerId: players[1],
  });
  assert.equal(validateMissionActionMessage(delegated, {
    roomId, state: current, hostPlayerId: hostId,
  }), null);
  assert.equal(validateMissionActionMessage(delegated, {
    roomId, state: current, hostPlayerId: players[1],
  }), "delegation_not_host");
});


test("presence sync recovers finished players after a missed broadcast or reconnect", () => {
  const presence = {
    [players[0]]: [{ playerId: players[0], finished: true }],
    [players[1]]: [{ playerId: players[1], finished: false }],
    outsider: [{ playerId: "outsider", finished: true }],
    [players[1] + "-spoof"]: [{ playerId: players[1], finished: true }],
  };
  assert.deepEqual(getFinishedRoomPlayerIds(presence, players), [players[0]]);
  assert.deepEqual(getFinishedRoomPlayerIds({}, players), []);
  assert.deepEqual(getFinishedRoomPlayerIds(null, players), []);
});
