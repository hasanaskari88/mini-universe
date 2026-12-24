export function shuffleItems(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export function normalizeRacingQuestion(item, grade) {
  if (!item || typeof item !== "object") throw new Error("Format soal tidak valid.");
  const prompt = typeof item.prompt === "string" ? item.prompt.trim() : "";
  const options = Array.isArray(item.options) ? item.options.map((value) => Number(String(value).trim())) : [];
  const answerIndex = Number(item.answerIndex);
  if (!prompt || prompt.length > 180 || options.length !== 4 ||
      options.some((value) => !Number.isInteger(value) || value < 0 || value > 100) ||
      new Set(options).size !== 4 || !Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) {
    throw new Error("Soal harus memiliki pertanyaan, empat pilihan angka unik, dan satu kunci jawaban.");
  }
  const explanation = typeof item.explanation === "string" ? item.explanation.trim() : "";
  return { prompt, answer: options[answerIndex], choices: options, hint: explanation || "Coba hitung kembali dengan teliti.", grade };
}

export function createAttemptQuestion(questionPack, grade, random = Math.random) {
  if (!Array.isArray(questionPack) || questionPack.length < 5) {
    throw new Error("Bank soal Grisan Circuit harus berisi minimal lima soal aktif.");
  }
  const normalized = questionPack.map((item) => normalizeRacingQuestion(item, grade));
  const selected = shuffleItems(normalized, random).slice(0, 5).map((question) => ({
    ...question,
    choices: shuffleItems(question.choices, random),
  }));
  return { ...selected[0], remainingQuestions: selected.slice(1) };
}

export function nextAttemptQuestion(current) {
  if (!current || !Array.isArray(current.remainingQuestions) || current.remainingQuestions.length === 0) return null;
  const [next, ...remaining] = current.remainingQuestions;
  return { ...next, remainingQuestions: remaining };
}
