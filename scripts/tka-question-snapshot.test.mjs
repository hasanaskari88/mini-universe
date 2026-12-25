import test from "node:test";
import assert from "node:assert/strict";
import { validateTkaQuestionSnapshot } from "../supabase/functions/admin-player-management/question-snapshot.mjs";

const uuid = (n) => "00000000-0000-4000-8000-" + String(n).padStart(12, "0");
const question = (id = uuid(2)) => ({ id, question_type: "multiple_choice", sort_order: 1, options: ["A", "B"] });
const valid = () => ({ version: 1, packages: [{ id: uuid(1), title: "Paket TKA", activity_type: "exam", target_mode: "BOTH", show_results: true, published_at: "2026-12-25T00:00:00.000Z", questions: [question()] }] });

test("accepts a valid UUID snapshot compatible with the Grisan cache", () => {
  const result = validateTkaQuestionSnapshot(valid());
  assert.equal(result.ok, true);
  assert.equal(result.packageCount, 1);
  assert.equal(result.questionCount, 1);
});

test("rejects invalid roots, versions and empty packages", () => {
  assert.equal(validateTkaQuestionSnapshot(null).reason, "invalid-root");
  assert.equal(validateTkaQuestionSnapshot({ version: 2, packages: [] }).reason, "unsupported-version");
  assert.equal(validateTkaQuestionSnapshot({ version: 1, packages: [] }).reason, "package-count");
  const snapshot = valid();
  snapshot.packages[0].questions = [];
  assert.equal(validateTkaQuestionSnapshot(snapshot).reason, "invalid-package");
});

test("rejects identifiers that cannot be stored in Grisan UUID columns", () => {
  const snapshot = valid();
  snapshot.packages[0].id = "package-1";
  assert.equal(validateTkaQuestionSnapshot(snapshot).reason, "invalid-package");
  const questionSnapshot = valid();
  questionSnapshot.packages[0].questions[0].id = "question-1";
  assert.equal(validateTkaQuestionSnapshot(questionSnapshot).reason, "invalid-question");
});

test("rejects duplicate packages and duplicate questions within a package", () => {
  const duplicatePackage = valid();
  duplicatePackage.packages.push(structuredClone(duplicatePackage.packages[0]));
  assert.equal(validateTkaQuestionSnapshot(duplicatePackage).reason, "duplicate-package");
  const duplicateQuestion = valid();
  duplicateQuestion.packages[0].questions.push(question());
  assert.equal(validateTkaQuestionSnapshot(duplicateQuestion).reason, "duplicate-question");
});

test("rejects invalid metadata, sort order, and question type", () => {
  const badDate = valid();
  badDate.packages[0].published_at = "not-a-date";
  assert.equal(validateTkaQuestionSnapshot(badDate).reason, "invalid-package");
  const badSort = valid();
  badSort.packages[0].questions[0].sort_order = "first";
  assert.equal(validateTkaQuestionSnapshot(badSort).reason, "invalid-question");
  const badType = valid();
  badType.packages[0].questions[0].question_type = "";
  assert.equal(validateTkaQuestionSnapshot(badType).reason, "invalid-question");
});

test("enforces package, question and payload limits", () => {
  const tooManyPackages = { version: 1, packages: Array.from({ length: 101 }, (_, i) => ({ id: uuid(i + 1), title: "P", questions: [question(uuid(i + 1000))] })) };
  assert.equal(validateTkaQuestionSnapshot(tooManyPackages).reason, "package-count");
  const tooManyQuestions = valid();
  tooManyQuestions.packages[0].questions = Array.from({ length: 5001 }, (_, i) => question(uuid(i + 1)));
  assert.equal(validateTkaQuestionSnapshot(tooManyQuestions).reason, "question-count");
  const tooLarge = valid();
  tooLarge.packages[0].questions[0].text = "x".repeat(8 * 1024 * 1024);
  assert.equal(validateTkaQuestionSnapshot(tooLarge).reason, "payload-size");
});
