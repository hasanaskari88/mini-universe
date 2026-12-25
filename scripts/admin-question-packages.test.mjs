import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { filterAndSortQuestionPackages } from "../src/lib/admin-question-packages.mjs";

const uiSource = await readFile(new URL("../app/admin/questions/question-bank.tsx", import.meta.url), "utf8");
const functionSource = await readFile(new URL("../supabase/functions/admin-player-management/index.ts", import.meta.url), "utf8");
const pageSource = await readFile(new URL("../app/admin/questions/page.tsx", import.meta.url), "utf8");
const loungeSource = await readFile(new URL("../app/lounge/room.tsx", import.meta.url), "utf8");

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

test("admin bank exposes search, sorting, and an opt-in empty-package view", () => {
  assert.match(uiSource, /aria-label="Cari paket soal"/);
  assert.match(uiSource, /aria-label="Urutkan paket soal"/);
  assert.match(uiSource, /Tampilkan paket 0 soal/);
  assert.match(uiSource, /filterAndSortQuestionPackages/);
});

test("game assignments reject active packages that have no active questions", () => {
  assert.match(functionSource, /select\("id",\{count:"exact",head:true\}\)\.eq\("package_id",packageId\)\.eq\("is_active",true\)/);
  assert.match(functionSource, /if\(\(questionCount\?\?0\)<1\)return reply\(\{error:"Paket tanpa soal tidak dapat dipasangkan ke permainan\."\},400\)/);
});

test("reset removes only the per-game override and leaves cached packages intact", () => {
  assert.match(functionSource, /body\.action==="reset-game-package"/);
  assert.match(functionSource, /universe_game_question_assignments"\)\.delete\(\)\.eq\("game_id",gameId\)/);
  assert.doesNotMatch(functionSource, /reset-game-package[\s\S]{0,700}universe_question_packages"\)\.delete/);
  assert.match(uiSource, /KEMBALI KE BAWAAN/);
  assert.match(uiSource, /Gunakan paket bawaan game/);
});

test("admin question sections are collapsible and solo Circuit has a direct launch", () => {
  assert.match(pageSource, /<details className="admin-question-accordion"/);
  assert.match(pageSource, /Bank Soal Balapan Grisan Circuit/);
  assert.match(pageSource, /Bank Soal TKA dan Pengaturan Paket/);
  assert.match(loungeSource, /className="room-solo-button" href="\/racing"/);
});
