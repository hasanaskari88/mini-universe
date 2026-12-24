import test from "node:test";
import assert from "node:assert/strict";
import { buildActivityPlayerSummary, countActivePlayers7d } from "../supabase/functions/admin-player-management/activity-dashboard.mjs";

const profiles = [
  { id: "p1", username: "andi", display_name: "Andi", class_id: "c1", created_at: "2026-01-01" },
  { id: "p2", username: "budi", display_name: "Budi", class_id: "c1", created_at: "2026-01-02" },
  { id: "p3", username: "cici", display_name: "Cici", class_id: null, created_at: "2026-01-03" },
];
const classes = [{ id: "c1", name: "6A", school_name: "SD Contoh" }];

test("player dashboard keeps lifetime points and combines game events with attempts", () => {
  const result = buildActivityPlayerSummary(profiles, classes,
    [{ player_id: "p1", status: "completed", created_at: "2026-12-20", completed_at: "2026-12-20" }, { player_id: "p2", status: "active", created_at: "2026-12-21", completed_at: null }],
    [{ player_id: "p1", points_delta: 80, activity_type: "universe_game", created_at: "2026-12-22" }, { player_id: "p1", points_delta: -5, activity_type: "adjustment", created_at: "2026-12-23" }],
  );
  assert.deepEqual(result.players.map((p) => [p.id, p.points_total, p.attempts_total, p.completed_total]), [
    ["p1", 75, 2, 2], ["p2", 0, 1, 0], ["p3", 0, 0, 0],
  ]);
  assert.equal(result.players[0].class_name, "6A");
  assert.equal(result.players[2].class_name, "Belum masuk kelas");
  assert.deepEqual(result.classStandings, [{ class_name: "6A", school_name: "SD Contoh", players: 2, points: 75 }]);
  assert.deepEqual(result.schoolStandings, [{ school_name: "SD Contoh", players: 2, points: 75 }]);
});

test("active player count is distinct across game events and attempts", () => {
  const cutoff = Date.parse("2026-12-17T00:00:00.000Z");
  assert.equal(countActivePlayers7d(
    [{ player_id: "p1", created_at: "2026-12-01", completed_at: "2026-12-20" }, { player_id: "p2", created_at: "2026-12-21", completed_at: null }],
    [{ player_id: "p1", created_at: "2026-12-22", activity_type: "universe_game" }, { player_id: "p3", created_at: "2026-12-10", activity_type: "universe_game" }, { player_id: "p4", created_at: "2026-12-23", activity_type: "adjustment" }],
    cutoff,
  ), 3);
});

test("lifetime player aggregation preserves negative adjustments and stable tie ordering", () => {
  const result = buildActivityPlayerSummary(profiles, classes, [], [
    { player_id: "p1", points_delta: -10, activity_type: "adjustment", created_at: "2026-12-22" },
    { player_id: "p2", points_delta: -10, activity_type: "adjustment", created_at: "2026-12-22" },
  ]);
  assert.deepEqual(result.players.map((p) => p.id), ["p3", "p1", "p2"]);
  assert.equal(result.players[1].points_total, -10);
  assert.equal(result.players[2].points_total, -10);
});
