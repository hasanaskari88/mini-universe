import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createAttemptQuestion, nextAttemptQuestion, normalizeRacingQuestion, normalizeTkaCircuitQuestion, selectTkaCircuitQuestionPack } from "../supabase/functions/racing-game/question-bank.mjs";

const racingHandler = readFileSync(fileURLToPath(new URL("../supabase/functions/racing-game/index.ts", import.meta.url)), "utf8");

const pack=Array.from({length:12},(_,i)=>({prompt:"Soal unik "+i,options:[String(i),String(i+20),String(i+40),String(i+60)],answerIndex:1,explanation:"Pembahasan "+i}));

test("a racing attempt receives exactly five distinct questions from the bank",()=>{
 const first=createAttemptQuestion(pack,4,()=>0.37),seen=[first.prompt];let current=first;
 while((current=nextAttemptQuestion(current)))seen.push(current.prompt);
 assert.equal(seen.length,5);assert.equal(new Set(seen).size,5);assert.ok(seen.every(prompt=>pack.some(q=>q.prompt===prompt)));
});
test("the next question advances from the private snapshot without repeating",()=>{
 const first=createAttemptQuestion(pack,3,()=>0.61);const seen=[first.prompt];let current=first;
 for(let i=0;i<4;i++){current=nextAttemptQuestion(current);assert.ok(current);assert.equal(current.grade,3);assert.ok(Array.isArray(current.choices));seen.push(current.prompt);}
 assert.equal(nextAttemptQuestion(current),null);assert.equal(new Set(seen).size,5);
});
test("different random streams can produce different attempt sets",()=>{
 const a=createAttemptQuestion(pack,3,()=>0.13),b=createAttemptQuestion(pack,3,()=>0.83);
 assert.notDeepEqual([a.prompt,...a.remainingQuestions.map(q=>q.prompt)],[b.prompt,...b.remainingQuestions.map(q=>q.prompt)]);
});
test("invalid questions are rejected before a race can start",()=>{
 assert.throws(()=>normalizeRacingQuestion({prompt:"bad",options:["1","1","2","3"],answerIndex:0},3));
 assert.throws(()=>createAttemptQuestion(pack.slice(0,4),3));
});


const tkaArithmetic = (index, first = 7, operator = "×", second = 8) => {
  const answer = operator === "÷" ? first / second : first * second;
  const values = answer <= 97 ? [answer, answer + 1, answer + 2, answer + 3] : [answer, answer - 1, answer - 2, answer - 3];
  return {
    id: "question-" + index,
    question_type: "multiple_choice",
    question_text: `<p>Hasil dari ${first} ${operator} ${second} adalah ....</p>`,
    options: values.map((value, optionIndex) => ({ key: String.fromCharCode(65 + optionIndex), text: String(value) })),
    correct_option: "A",
    explanation: "Hitung operasi dengan benar.",
  };
};

test("TKA arithmetic adapter accepts basic multiplication and division only", () => {
  const multiply = normalizeTkaCircuitQuestion(tkaArithmetic(1));
  const divide = normalizeTkaCircuitQuestion(tkaArithmetic(2, 72, "÷", 8));
  assert.equal(multiply?.answerIndex, 0);
  assert.equal(multiply?.options[multiply.answerIndex], "56");
  assert.equal(divide?.options[divide.answerIndex], "9");
  assert.equal(normalizeTkaCircuitQuestion(tkaArithmetic(3, 2, "×", 11)), null);
  assert.equal(normalizeTkaCircuitQuestion(tkaArithmetic(4, 3, "÷", 4)), null);
});

test("TKA adapter rejects fractional, nonnumeric, malformed, and incorrect answer payloads", () => {
  assert.equal(normalizeTkaCircuitQuestion(tkaArithmetic(1, 3, "÷", 4)), null);
  const wrongAnswer = tkaArithmetic(2);
  wrongAnswer.correct_option = "B";
  assert.equal(normalizeTkaCircuitQuestion(wrongAnswer), null);
  const htmlOption = tkaArithmetic(3);
  htmlOption.options[0].text = "<p>lima puluh empat</p>";
  assert.equal(normalizeTkaCircuitQuestion(htmlOption), null);
  const duplicateKey = tkaArithmetic(4);
  duplicateKey.options[3].key = "C";
  assert.equal(normalizeTkaCircuitQuestion(duplicateKey), null);
  const nonInteger = tkaArithmetic(5);
  nonInteger.options[0].text = "54,5";
  assert.equal(normalizeTkaCircuitQuestion(nonInteger), null);
});

test("TKA selector requires five valid unique questions and caps at twenty", () => {
  const rows = Array.from({ length: 24 }, (_, index) => tkaArithmetic(index, (index % 10) + 1, "×", Math.floor(index / 10) + 1));
  rows.push({ ...tkaArithmetic(25), question_text: "Hasil dari 3 ÷ 3/4 adalah ...." });
  const selected = selectTkaCircuitQuestionPack(rows, 20);
  assert.equal(selected.length, 20);
  assert.ok(selected.every((question) => question.options.length === 4));
  assert.ok(selected.every((question) => Number(question.options[question.answerIndex]) >= 1 && Number(question.options[question.answerIndex]) <= 100));
  assert.equal(selectTkaCircuitQuestionPack(rows.slice(0, 4), 20).length, 0);
  assert.equal(selectTkaCircuitQuestionPack(rows, 4).length, 0);
});


test("solo and room Circuit both use the same server-side question-pack loader", () => {
  assert.equal((racingHandler.match(/const questionPack=await loadCircuitQuestionPack\(admin\);/g) ?? []).length, 2);
  assert.match(racingHandler, /eq\("game_id","grisan-circuit"\)/);
  assert.match(racingHandler, /eq\("source_key","tka-platform"\)/);
  assert.match(racingHandler, /adapted\.length>=5/);
  assert.match(racingHandler, /select\("question_pack"\)\.eq\("slug","grisan-circuit"\)/);
});

test("public Circuit question response never includes the answer or explanation", () => {
  assert.match(racingHandler, /function publicQuestion\(q:StoredQuestion,round:number\)\{return \{prompt:q\.prompt,choices:q\.choices,round,total:TOTAL\};\}/);
});

test("TKA adapter accepts the arithmetic wording already used by the live Circuit bank", () => {
  const liveStyle = tkaArithmetic(90);
  liveStyle.question_text = "<p>Berapakah hasil 7 × 8?</p>";
  assert.equal(normalizeTkaCircuitQuestion(liveStyle)?.options[0], "56");

  const withoutIntro = tkaArithmetic(91, 9, "×", 9);
  withoutIntro.question_text = "Hasil 9 × 9 adalah ....";
  assert.equal(normalizeTkaCircuitQuestion(withoutIntro)?.options[0], "81");

  const directExpression = tkaArithmetic(92, 54, "÷", 6);
  directExpression.question_text = "54 ÷ 6 = ?";
  assert.equal(normalizeTkaCircuitQuestion(directExpression)?.options[0], "9");
});
