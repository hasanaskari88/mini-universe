import test from "node:test";
import assert from "node:assert/strict";
import { buildSeasonStats, normalizePlayerListPage, resetPlayerUsernames, sumPlayerPoints } from "../supabase/functions/admin-player-management/admin-player-list.mjs";

test("player list page is bounded and defaults invalid input to the first page", () => {
  assert.equal(normalizePlayerListPage(-1), 0);
  assert.equal(normalizePlayerListPage(2), 2);
  assert.equal(normalizePlayerListPage(5000), 1000);
  assert.equal(normalizePlayerListPage("2"), 0);
});

test("point totals aggregate only the supplied player-event rows", () => {
  const totals = sumPlayerPoints([
    { player_id: "a", points_delta: 10 },
    { player_id: "b", points_delta: 30 },
    { player_id: "a", points_delta: -4 },
  ]);
  assert.equal(totals.get("a"), 6);
  assert.equal(totals.get("b"), 30);
  assert.equal(totals.has("not-on-page"), false);
});

test("targeted PIN resets produce a deduplicated username filter; full reset remains unscoped", () => {
  assert.deepEqual(resetPlayerUsernames([{ username: "siswa_1" }, { username: "siswa_2" }, { username: "siswa_1" }]), ["siswa_1", "siswa_2"]);
  assert.deepEqual(resetPlayerUsernames([]), []);
  assert.equal(resetPlayerUsernames(null), null);
});

test("season statistics include only selected seasons and count unique players", () => {
  const stats = buildSeasonStats(
    [{ id: "s1" }, { id: "s2" }],
    [
      { season_id: "s1", player_id: "a", points_delta: 10, activity_type: "universe_game" },
      { season_id: "s1", player_id: "a", points_delta: 5, activity_type: "other" },
      { season_id: "old", player_id: "z", points_delta: 999, activity_type: "universe_game" },
    ],
    [
      { season_id: "s1", player_id: "b", status: "completed" },
      { season_id: "s1", player_id: "a", status: "failed" },
      { season_id: "s2", player_id: "c", status: "active" },
      { season_id: null, player_id: "z", status: "completed" },
    ],
  );
  assert.deepEqual(
    { points: stats.get("s1").points, pointEvents: stats.get("s1").pointEvents, players: stats.get("s1").players.size, games: stats.get("s1").games, completedGames: stats.get("s1").completedGames },
    { points: 15, pointEvents: 2, players: 2, games: 3, completedGames: 2 },
  );
  assert.deepEqual(
    { points: stats.get("s2").points, players: stats.get("s2").players.size, games: stats.get("s2").games },
    { points: 0, players: 1, games: 1 },
  );
});
