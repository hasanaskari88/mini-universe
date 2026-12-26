export function buildAttemptRecovery(attempt) {
  if (!attempt || !["active", "completed", "failed"].includes(attempt.status)) return null;

  const currentRound = Number(attempt.current_round);
  const correctCount = Number(attempt.correct_count);
  const boost = Number(attempt.boost);
  if (!Number.isInteger(currentRound) || currentRound < 1 || currentRound > 5) return null;
  if (!Number.isInteger(correctCount) || correctCount < 0 || correctCount > 5) return null;
  if (!Number.isInteger(boost) || boost < 0 || boost > 100) return null;

  if (attempt.status === "active") {
    const question = attempt.question;
    if (!question || typeof question.prompt !== "string" || !Array.isArray(question.choices) ||
      question.choices.length !== 4 || !question.choices.every(Number.isFinite)) return null;
    return {
      status: "active",
      currentRound,
      correctCount,
      boost,
      finished: false,
      points: null,
      question: { prompt: question.prompt, choices: question.choices, round: currentRound, total: 5 },
    };
  }

  if (attempt.status === "completed") {
    return {
      status: "completed",
      currentRound,
      correctCount,
      boost,
      finished: true,
      points: attempt.attempt_type === "qualification" ? 0 : correctCount * 10 + Math.floor(boost / 10),
      question: null,
    };
  }

  return {
    status: "failed",
    currentRound,
    correctCount,
    boost,
    finished: false,
    points: null,
    question: null,
  };
}
