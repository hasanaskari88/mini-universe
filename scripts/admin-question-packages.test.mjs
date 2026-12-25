import assert from "node:assert/strict";
import test from "node:test";
import { filterAndSortQuestionPackages } from "../src/lib/admin-question-packages.mjs";

const packages = [
  { id: "b", title: "Bahasa Indonesia", subtest: "Membaca", question_count: 12 },
  { id: "empty", title: "Paket Kosong", subtest: "Draft", question_count: 0 },
  { id: "a", title: "IPAS", subtest: "Lingkungan", question_count: 30 },
  { id: "c", title: "Matematika", subtest: "Operasi Hitung", question_count: 12 },
];

test("hides zero-question packages by default without mutating source data", () => {
  const result = filterAndSortQuestionPackages(packages);
  assert.deepEqual(result.map((item) => item.id), ["a", "b", "c"]);
  assert.equal(packages.length, 4);
});

test("can include empty packages for administration without deleting them", () => {
  const result = filterAndSortQuestionPackages(packages, { includeEmpty: true });
  assert.equal(result.length, 4);
  assert.equal(result.at(-1).id, "empty");
});

test("search matches title and metadata without changing the question-count sort", () => {
  const result = filterAndSortQuestionPackages(packages, { search: "operasi" });
  assert.deepEqual(result.map((item) => item.id), ["c"]);
});

test("alphabetical sort is stable for equal titles and includes all non-empty packages", () => {
  const result = filterAndSortQuestionPackages(packages, { sort: "title" });
  assert.deepEqual(result.map((item) => item.id), ["b", "a", "c"]);
});

test("empty and invalid question counts are hidden unless explicitly requested", () => {
  const result = filterAndSortQuestionPackages([
    { id: "valid", title: "Valid", question_count: "2" },
    { id: "bad", title: "Bad", question_count: null },
  ]);
  assert.deepEqual(result.map((item) => item.id), ["valid"]);
});
