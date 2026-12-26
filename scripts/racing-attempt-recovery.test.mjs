import assert from "node:assert/strict";
import test from "node:test";
import { buildAttemptRecovery } from "../supabase/functions/racing-game/attempt-recovery.mjs";

const activeAttempt = (overrides = {}) => ({
  status: "active",
  current_round: 3,
  correct_count: 2,
  boost: 48,
  attempt_type: "race",
  question: {
    prompt: "7 × 8 = ?",
    answer: 56,
    choices: [56, 54, 58, 49],
    hint: "Kunci dan pembahasan tidak boleh dikirim kembali.",
    remainingQuestions: [{ prompt: "rahasia", answer: 1 }],
  },
  ...overrides,
});

test("active recovery returns only the current public question and progress", () => {
  const result = buildAttemptRecovery(activeAttempt());
  assert.deepEqual(result, {
    status: "active",
    currentRound: 3,
    correctCount: 2,
    boost: 48,
    finished: false,
    points: null,
    question: { prompt: "7 × 8 = ?", choices: [56, 54, 58, 49], round: 3, total: 5 },
  });
  assert.equal(JSON.stringify(result).includes('"answer"'), false);
  assert.equal(JSON.stringify(result).includes('"hint"'), false);
  assert.equal(JSON.stringify(result).includes("remainingQuestions"), false);
});

test("completed recovery restores the exact account points without re-awarding them", () => {
  const result = buildAttemptRecovery(activeAttempt({
    status: "completed", current_round: 5, correct_count: 4, boost: 87,
  }));
  assert.equal(result.finished, true);
  assert.equal(result.points, 48);
  assert.equal(result.question, null);
});

test("qualification completion does not award regular Circuit points", () => {
  const result = buildAttemptRecovery(activeAttempt({
    status: "completed", current_round: 5, attempt_type: "qualification",
  }));
  assert.equal(result.points, 0);
});

test("failed and malformed attempts do not expose a resumable question", () => {
  assert.equal(buildAttemptRecovery(activeAttempt({ status: "failed" })).question, null);
  assert.equal(buildAttemptRecovery(activeAttempt({ current_round: 6 })), null);
  assert.equal(buildAttemptRecovery(activeAttempt({ boost: 101 })), null);
  assert.equal(buildAttemptRecovery(activeAttempt({ question: { prompt: "bad", choices: [1, 2] } })), null);
  assert.equal(buildAttemptRecovery(null), null);
});
