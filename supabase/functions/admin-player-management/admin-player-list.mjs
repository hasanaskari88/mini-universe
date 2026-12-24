export function normalizePlayerListPage(page) {
  const value = Number.isInteger(page) ? page : 0;
  return Math.max(0, Math.min(1000, value));
}

export function sumPlayerPoints(events) {
  const totals = new Map();
  for (const event of events ?? []) {
    if (typeof event.player_id !== "string") continue;
    totals.set(event.player_id, (totals.get(event.player_id) ?? 0) + (Number(event.points_delta) || 0));
  }
  return totals;
}

export function resetPlayerUsernames(normalized) {
  if (!Array.isArray(normalized)) return null;
  return [...new Set(normalized.map((row) => row.username).filter((username) => typeof username === "string" && username.length > 0))];
}

export function buildSeasonStats(seasons, events, attempts) {
  const stats = new Map();
  for (const season of seasons ?? []) {
    stats.set(season.id, { points: 0, pointEvents: 0, players: new Set(), games: 0, completedGames: 0 });
  }
  for (const event of events ?? []) {
    const stat = stats.get(event.season_id);
    if (!stat) continue;
    stat.points += Number(event.points_delta) || 0;
    stat.pointEvents++;
    stat.players.add(event.player_id);
    if (event.activity_type === "universe_game") {
      stat.games++;
      stat.completedGames++;
    }
  }
  for (const attempt of attempts ?? []) {
    const stat = stats.get(attempt.season_id);
    if (!stat) continue;
    stat.games++;
    if (attempt.status === "completed") stat.completedGames++;
    stat.players.add(attempt.player_id);
  }
  return stats;
}
