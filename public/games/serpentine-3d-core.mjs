export const GRID_SIZE = 17;
export const START_LENGTH = 3;

const QUESTION_FACTS = [
  { prompt: "6 × 7 = ?", answer: 42, choices: [36, 42, 48] },
  { prompt: "8 × 9 = ?", answer: 72, choices: [63, 72, 81] },
  { prompt: "56 ÷ 7 = ?", answer: 8, choices: [7, 8, 9] },
  { prompt: "81 ÷ 9 = ?", answer: 9, choices: [8, 9, 7] },
  { prompt: "12 × 5 = ?", answer: 60, choices: [50, 60, 70] },
  { prompt: "96 ÷ 8 = ?", answer: 12, choices: [10, 12, 14] },
  { prompt: "15 × 4 = ?", answer: 60, choices: [45, 60, 75] },
  { prompt: "100 ÷ 10 = ?", answer: 10, choices: [10, 11, 12] },
];

export function createQuestion(index = 0) {
  const fact = QUESTION_FACTS[((Number.isInteger(index) ? index : 0) % QUESTION_FACTS.length + QUESTION_FACTS.length) % QUESTION_FACTS.length];
  return { prompt: fact.prompt, answer: fact.answer, choices: [...fact.choices] };
}

export function createInitialSnake() {
  const center = Math.floor(GRID_SIZE / 2);
  return [{ x: center, z: center }, { x: center - 1, z: center }, { x: center - 2, z: center }];
}

export function isOppositeDirection(current, next) {
  return Boolean(current && next && current.x + next.x === 0 && current.z + next.z === 0);
}

export function nextHeadPosition(head, direction) {
  if (!head || !direction || !Number.isFinite(head.x) || !Number.isFinite(head.z)) return null;
  return { x: head.x + direction.x, z: head.z + direction.z };
}

export function isInsideGrid(position, size = GRID_SIZE) {
  return Boolean(position && Number.isInteger(position.x) && Number.isInteger(position.z) && position.x >= 0 && position.z >= 0 && position.x < size && position.z < size);
}

export function hitsSnake(position, snake, willGrow = false) {
  if (!position || !Array.isArray(snake)) return false;
  const body = willGrow ? snake : snake.slice(0, -1);
  return body.some((segment) => segment.x === position.x && segment.z === position.z);
}

export function applySnakeStep(snake, nextHead, grow = false) {
  if (!Array.isArray(snake) || snake.length === 0 || !nextHead) return [];
  return [nextHead, ...snake.slice(0, grow ? undefined : -1)];
}

export function isCorrectAnswer(question, choice) {
  return Boolean(question && Number.isFinite(question.answer) && Number(choice) === question.answer);
}

export function getBestScore(storageValue) {
  const score = Number(storageValue);
  return Number.isFinite(score) && score > 0 ? Math.floor(score) : 0;
}
