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

function plainText(value) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&times;|&#215;|&#xD7;/gi, "×")
    .replace(/&divide;|&#247;|&#xF7;/gi, "÷")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function parseBasicArithmeticPrompt(value) {
  const prompt = plainText(value);
  const match = prompt.match(/^(?:(?:berapakah|berapa)\s+)?hasil\s+dari\s+(\d{1,3})\s*([×x*÷])\s*(\d{1,2})(?:\s+adalah)?\s*(?:\.{2,}|[?.!]*)$/i)
    ?? prompt.match(/^(\d{1,3})\s*([×x*÷])\s*(\d{1,2})\s*(?:=\s*\?|[?.!]*)$/i);
  if (!match) return null;
  const first = Number(match[1]);
  const operator = ["x", "X", "*"].includes(match[2]) ? "×" : match[2];
  const second = Number(match[3]);
  if (!Number.isInteger(first) || !Number.isInteger(second)) return null;
  if (operator === "×") {
    if (first < 1 || first > 10 || second < 1 || second > 10) return null;
    const answer = first * second;
    return answer <= 100 ? { prompt, answer } : null;
  }
  if (first < 1 || first > 100 || second < 1 || second > 10 || first % second !== 0) return null;
  const answer = first / second;
  return answer <= 100 ? { prompt, answer } : null;
}

export function normalizeTkaCircuitQuestion(payload) {
  if (!payload || typeof payload !== "object" || payload.question_type && payload.question_type !== "multiple_choice") return null;
  const arithmetic = parseBasicArithmeticPrompt(payload.question_text);
  if (!arithmetic || !Array.isArray(payload.options) || payload.options.length !== 4) return null;
  const options = [];
  const seen = new Set();
  for (const item of payload.options) {
    const value = plainText(item?.text);
    if (!/^\d{1,3}$/.test(value) || !["A", "B", "C", "D"].includes(String(item?.key ?? "").trim().toUpperCase())) return null;
    const number = Number(value);
    if (number < 0 || number > 100 || seen.has(number) || options.some((option) => option.key === String(item?.key ?? "").trim().toUpperCase())) return null;
    seen.add(number);
    options.push({ key: String(item?.key ?? "").trim().toUpperCase(), value: number });
  }
  const answerKey = String(payload.correct_option ?? "").trim().toUpperCase();
  const answer = options.find((option) => option.key === answerKey);
  if (!answer || answer.value !== arithmetic.answer) return null;
  const explanation = plainText(payload.explanation).slice(0, 300) || `Jawaban yang benar adalah ${arithmetic.answer}.`;
  return {
    prompt: arithmetic.prompt,
    options: options.map((option) => String(option.value)),
    answerIndex: options.findIndex((option) => option.key === answerKey),
    explanation,
  };
}

export function selectTkaCircuitQuestionPack(rows, limit = 20) {
  if (!Array.isArray(rows) || !Number.isInteger(limit) || limit < 5 || limit > 20) return [];
  const selected = [];
  const seen = new Set();
  for (const row of rows) {
    const question = normalizeTkaCircuitQuestion(row);
    if (!question || seen.has(question.prompt.toLocaleLowerCase("id"))) continue;
    seen.add(question.prompt.toLocaleLowerCase("id"));
    selected.push(question);
    if (selected.length === limit) break;
  }
  return selected.length >= 5 ? selected : [];
}
