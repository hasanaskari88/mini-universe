const SIZE = 6;
const START = { x: 0, y: 0 };
const EXIT = { x: 2, y: 2 };
const ARTIFACTS = [
  { id: "bintang", x: 0, y: 5 },
  { id: "kompas", x: 5, y: 5 },
  { id: "mutiara", x: 5, y: 0 },
];
const GATES = [
  { id: "gerbang-1", x: 0, y: 2, operation: "multiply" },
  { id: "gerbang-2", x: 2, y: 0, operation: "divide" },
  { id: "gerbang-3", x: 5, y: 3, operation: "divide" },
];
const WALL_LAYOUTS = [
  [[1, 1], [1, 3], [2, 3], [3, 1], [4, 3], [3, 4]],
  [[1, 2], [1, 4], [2, 4], [3, 2], [4, 2], [4, 4]],
];
const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function hash(value) {
  let result = 2166136261;
  for (const char of String(value)) {
    result ^= char.charCodeAt(0);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function samePosition(a, b) {
  return a.x === b.x && a.y === b.y;
}

function isWall(state, position) {
  return state.walls.some(([x, y]) => x === position.x && y === position.y);
}

function challengeFor(matchId, gateId) {
  const gate = GATES.find((item) => item.id === gateId);
  if (!gate) return null;
  const seed = hash(matchId + ":" + gateId);
  const a = (seed % 9) + 1;
  const b = ((seed >>> 8) % 9) + 1;
  if (gate.operation === "multiply") {
    return { gateId, question: a + " × " + b + " = ?", answer: a * b };
  }
  const divisor = a;
  const quotient = b;
  return { gateId, question: (divisor * quotient) + " ÷ " + divisor + " = ?", answer: quotient };
}

export function createMissionState(matchId, playerIds) {
  if (typeof matchId !== "string" || !matchId.trim() || matchId.length > 80) {
    throw new TypeError("matchId tidak valid");
  }
  if (!Array.isArray(playerIds) || playerIds.length < 1 || playerIds.length > 15) {
    throw new TypeError("Misi Pulau membutuhkan 1–15 pemain");
  }
  if (playerIds.some((id) => typeof id !== "string" || !id.trim() || id.length > 80)
    || new Set(playerIds).size !== playerIds.length) {
    throw new TypeError("Daftar pemain tidak valid");
  }
  const layout = WALL_LAYOUTS[hash(matchId) % WALL_LAYOUTS.length];
  return {
    version: 1,
    matchId,
    seq: 0,
    playerIds: [...playerIds],
    turnIndex: 0,
    position: { ...START },
    walls: layout.map(([x, y]) => [x, y]),
    artifacts: ARTIFACTS.map((item) => ({ ...item, collected: false })),
    openedGates: [],
    challenge: null,
    status: "playing",
  };
}

export function validateMissionEvent(event, state) {
  if (!event || typeof event !== "object" || Array.isArray(event)) return "invalid_event";
  try {
    if (JSON.stringify(event).length > 512) return "event_too_large";
  } catch {
    return "invalid_event";
  }
  if (event.matchId !== state.matchId) return "wrong_match";
  if (!Number.isSafeInteger(event.seq) || event.seq !== state.seq + 1) return "stale_or_out_of_order";
  if (typeof event.actorId !== "string" || !state.playerIds.includes(event.actorId)) return "invalid_actor";
  const turnPlayerId = event.turnPlayerId ?? event.actorId;
  if (typeof turnPlayerId !== "string" || turnPlayerId !== state.playerIds[state.turnIndex]) return "not_your_turn";
  if (typeof event.actionId !== "string" || !event.actionId || event.actionId.length > 80) return "invalid_action_id";
  if (!event.action || typeof event.action !== "object" || Array.isArray(event.action)) return "invalid_action";
  if (event.action.type === "move" && DIRECTIONS[event.action.direction]) return null;
  if (event.action.type === "answer" && Number.isInteger(event.action.value) && event.action.value >= 0 && event.action.value <= 1000) return null;
  return "invalid_action";
}

export function applyMissionEvent(state, event) {
  const invalid = validateMissionEvent(event, state);
  if (invalid) return { ok: false, reason: invalid, state };

  if (state.status !== "playing") return { ok: false, reason: "game_finished", state };
  const next = structuredClone(state);
  next.seq = event.seq;

  if (event.action.type === "move") {
    if (next.challenge) return { ok: false, reason: "challenge_pending", state };
    const delta = DIRECTIONS[event.action.direction];
    const target = { x: next.position.x + delta.x, y: next.position.y + delta.y };
    if (target.x < 0 || target.y < 0 || target.x >= SIZE || target.y >= SIZE || isWall(next, target)) {
      return { ok: false, reason: "blocked", state };
    }

    const gate = GATES.find((item) => samePosition(item, target) && !next.openedGates.includes(item.id));
    if (gate) {
      const challenge = challengeFor(next.matchId, gate.id);
      next.challenge = { gateId: gate.id, question: challenge.question };
      return { ok: true, state: next, turnContinues: true, event: "challenge_started" };
    }
    next.position = target;
    next.artifacts = next.artifacts.map((item) =>
      samePosition(item, target) ? { ...item, collected: true } : item
    );
    if (samePosition(target, EXIT) && next.artifacts.every((item) => item.collected)) {
      next.status = "won";
      return { ok: true, state: next, turnContinues: false, event: "game_finish" };
    }
    next.turnIndex = (next.turnIndex + 1) % next.playerIds.length;
    return { ok: true, state: next, turnContinues: false, event: "state_sync" };
  }

  if (!next.challenge) return { ok: false, reason: "no_challenge", state };
  if (!isMissionAnswerCorrect(next.matchId, next.challenge.gateId, event.action.value)) {
    return { ok: true, state: next, turnContinues: true, event: "challenge_wrong" };
  }
  const gate = GATES.find((item) => item.id === next.challenge.gateId);
  next.openedGates.push(gate.id);
  next.position = { x: gate.x, y: gate.y };
  next.challenge = null;
  next.artifacts = next.artifacts.map((item) =>
    samePosition(item, next.position) ? { ...item, collected: true } : item
  );
  next.turnIndex = (next.turnIndex + 1) % next.playerIds.length;
  return { ok: true, state: next, turnContinues: false, event: "challenge_correct" };
}

export function getMissionChallenge(matchId, gateId) {
  const challenge = challengeFor(matchId, gateId);
  return challenge ? { gateId: challenge.gateId, question: challenge.question } : null;
}

export function isMissionAnswerCorrect(matchId, gateId, value) {
  const challenge = challengeFor(matchId, gateId);
  return Boolean(challenge && Number.isInteger(value) && value === challenge.answer);
}

export function getMissionLayout(matchId) {
  const state = createMissionState(matchId, ["pemain-1", "pemain-2"]);
  return {
    size: SIZE,
    start: { ...START },
    exit: { ...EXIT },
    walls: state.walls.map(([x, y]) => ({ x, y })),
    artifacts: ARTIFACTS.map(({ id, x, y }) => ({ id, x, y })),
    gates: GATES.map(({ id, x, y }) => ({ id, x, y })),
  };
}
