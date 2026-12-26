import test from "node:test";
import assert from "node:assert/strict";
import { mapGameHistory, mapRaceHistory, pageActivityHistory, sortActivityHistory } from "../supabase/functions/admin-player-management/activity-history.mjs";

test("game history parses correct answers separately from score", () => {
  const row = mapGameHistory({
    id: "game-1",
    player_id: "player-1",
    points_delta: 80,
    activity_type: "universe_game",
    reason: "Perkalian Ceria: skor 80, benar 4/5",
    created_at: "2026-12-24T10:00:00.000Z",
  }, { username: "andi01", display_name: "Andi" }, { name: "6A", school_name: "SD Contoh" });

  assert.equal(row.points, 80);
  assert.equal(row.correct_count, 4);
  assert.equal(row.game_title, "Perkalian Ceria");
  assert.equal(row.attempt_type, "game");
  assert.equal(row.status, "completed");
});


test("new server-session game results appear with title and correct answer totals", () => {
  const row = mapGameHistory({
    id: "game-session-1",
    player_id: "player-1",
    points_delta: 30,
    activity_type: "universe_game",
    reason: "Dikejar Macan: 3/5 jawaban benar",
    created_at: "2026-12-26T04:00:00.000Z",
  }, { username: "andi01", display_name: "Andi" }, { name: "6A", school_name: "SD Contoh" });

  assert.equal(row.points, 30);
  assert.equal(row.correct_count, 3);
  assert.equal(row.total_questions, 5);
  assert.equal(row.game_title, "Dikejar Macan");
  assert.equal(row.attempt_type, "game");
  assert.equal(row.status, "completed");
});


test("Misi Pulau room and solo point events retain their question totals in admin history", () => {
  const row = mapGameHistory({
    id: "misi-pulau-record-1",
    player_id: "player-1",
    points_delta: 260,
    activity_type: "universe_game",
    reason: "Misi Pulau: 20/20 soal, 42.5 detik, 1 jawaban salah",
    created_at: "2026-12-26T04:00:00.000Z",
  }, { username: "andi01", display_name: "Andi" }, { name: "6A", school_name: "SD Contoh" });

  assert.equal(row.points, 260);
  assert.equal(row.correct_count, 20);
  assert.equal(row.total_questions, 20);
  assert.equal(row.game_title, "Misi Pulau");
});

test("game history keeps safe fallbacks for legacy reason text", () => {
  const row = mapGameHistory({
    id: "game-legacy",
    points_delta: 10,
    reason: "Game lama",
    created_at: "2026-12-24T10:00:00.000Z",
  });
  assert.equal(row.correct_count, 0);
  assert.equal(row.game_title, "Game Universe");
  assert.equal(row.username, "akun tidak ditemukan");
});

test("race history retains established score formula and profile fields", () => {
  const row = mapRaceHistory({
    id: "race-1", attempt_type: "race", status: "completed",
    correct_count: 4, boost: 50, elapsed_ms: 12000,
    created_at: "2026-12-24T10:00:00.000Z", completed_at: "2026-12-24T10:00:12.000Z",
  }, { username: "budi02", display_name: "Budi" }, { name: "6B", school_name: "SD Contoh" });
  assert.equal(row.points, 45);
  assert.equal(row.correct_count, 4);
  assert.equal(row.class_name, "6B");
});

test("history sorting and pagination are deterministic across mixed sources", () => {
  const entries = [
    { id: "b", created_at: "2026-12-24T10:00:00.000Z", correct_count: 2 },
    { id: "a", created_at: "2026-12-24T10:00:00.000Z", correct_count: 4 },
    { id: "c", created_at: "2026-12-24T09:00:00.000Z", correct_count: 5 },
  ];
  assert.deepEqual(sortActivityHistory(entries, "newest").map((x) => x.id), ["a", "b", "c"]);
  assert.deepEqual(sortActivityHistory(entries, "oldest").map((x) => x.id), ["c", "a", "b"]);
  assert.deepEqual(sortActivityHistory(entries, "score").map((x) => x.id), ["c", "a", "b"]);
  assert.deepEqual(pageActivityHistory(entries, 1, 2, "newest"), {
    items: [entries[2]], total: 3, page: 1, pageSize: 2,
  });
});

test("history pagination clamps invalid and excessive page numbers", () => {
  const entries = Array.from({ length: 25 }, (_, i) => ({
    id: String(i), created_at: new Date(2026, 0, 1, 0, i).toISOString(), correct_count: 0,
  }));
  assert.equal(pageActivityHistory(entries, -5, 20).page, 0);
  assert.equal(pageActivityHistory(entries, 9999, 20).page, 1000);
  assert.equal(pageActivityHistory(entries, 1, 20).items.length, 5);
});
