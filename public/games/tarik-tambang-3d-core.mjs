const QUESTIONS = [
  { prompt: "7 × 8 = ?", answer: 56, choices: [54, 56, 64] },
  { prompt: "72 ÷ 9 = ?", answer: 8, choices: [7, 8, 9] },
  { prompt: "12 × 6 = ?", answer: 72, choices: [62, 72, 82] },
  { prompt: "90 ÷ 10 = ?", answer: 9, choices: [8, 9, 10] },
  { prompt: "15 × 5 = ?", answer: 75, choices: [65, 75, 85] },
  { prompt: "64 ÷ 8 = ?", answer: 8, choices: [6, 7, 8] },
  { prompt: "9 × 9 = ?", answer: 81, choices: [72, 81, 90] },
  { prompt: "84 ÷ 7 = ?", answer: 12, choices: [11, 12, 13] },
  { prompt: "25 × 4 = ?", answer: 100, choices: [90, 100, 110] },
  { prompt: "96 ÷ 12 = ?", answer: 8, choices: [6, 8, 10] },
];

export const WIN_POSITION = 5;
export const TEAMS = Object.freeze(["red", "blue"]);

export function createTugState() {
  return {
    phase: "ready",
    rope: 0,
    round: 0,
    questionIndex: 0,
    question: null,
    buzzTeam: null,
    stealTeam: null,
    winner: null,
    lastResult: null,
  };
}

export function getTugQuestion(index = 0) {
  const safeIndex = Number.isInteger(index) ? index : 0;
  const item = QUESTIONS[((safeIndex % QUESTIONS.length) + QUESTIONS.length) % QUESTIONS.length];
  return { prompt: item.prompt, answer: item.answer, choices: [...item.choices] };
}

export function startTugRound(state) {
  if (!state || state.phase === "finished") return state;
  return {
    ...state,
    phase: "buzz",
    round: state.round + 1,
    questionIndex: state.questionIndex + 1,
    question: getTugQuestion(state.questionIndex),
    buzzTeam: null,
    stealTeam: null,
    lastResult: null,
  };
}

export function buzzIn(state, team) {
  if (!state || state.phase !== "buzz" || !TEAMS.includes(team) || state.buzzTeam) return state;
  return { ...state, phase: "answer", buzzTeam: team, stealTeam: null };
}

export function submitTugAnswer(state, team, choice) {
  if (!state || state.phase !== "answer" || !state.question || team !== state.buzzTeam) return state;
  const correct = Number(choice) === state.question.answer;
  if (correct) {
    const rope = Math.max(-WIN_POSITION, Math.min(WIN_POSITION, state.rope + (team === "red" ? 1 : -1)));
    const winner = rope === WIN_POSITION ? "red" : rope === -WIN_POSITION ? "blue" : null;
    return { ...state, phase: winner ? "finished" : "result", rope, winner, buzzTeam: null, stealTeam: null, lastResult: { team, correct: true } };
  }
  if (!state.stealTeam) {
    const opponent = team === "red" ? "blue" : "red";
    return { ...state, buzzTeam: opponent, stealTeam: opponent, lastResult: { team, correct: false, stolenBy: opponent } };
  }
  return { ...state, phase: "result", buzzTeam: null, stealTeam: null, lastResult: { team, correct: false, roundMissed: true } };
}

export function getTugWinnerText(team) {
  if (team === "red") return "Tim Merah menang!";
  if (team === "blue") return "Tim Biru menang!";
  return "";
}
