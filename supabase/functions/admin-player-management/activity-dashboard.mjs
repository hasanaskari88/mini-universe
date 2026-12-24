export function countActivePlayers7d(attempts, events, cutoffMs, allowedPlayerIds) {
  const active = new Set();
  for (const attempt of attempts ?? []) {
    const timestamp = Date.parse(attempt.completed_at ?? attempt.created_at);
    if (attempt.player_id && (!allowedPlayerIds || allowedPlayerIds.has(attempt.player_id)) && Number.isFinite(timestamp) && timestamp >= cutoffMs) active.add(attempt.player_id);
  }
  for (const event of events ?? []) {
    const timestamp = Date.parse(event.created_at);
    if (event.player_id && (!allowedPlayerIds || allowedPlayerIds.has(event.player_id)) && Number.isFinite(timestamp) && timestamp >= cutoffMs) active.add(event.player_id);
  }
  return active.size;
}

export function buildActivityPlayerSummary(profiles, classes, attempts, events) {
  const classById = new Map((classes ?? []).map((item) => [item.id, item]));
  const statsByPlayer = new Map();
  const getStats = (id) => statsByPlayer.get(id) ?? { points: 0, attempts: 0, completed: 0, lastActive: null };
  const updateLastActive = (stats, value) => {
    if (value && (!stats.lastActive || Date.parse(value) > Date.parse(stats.lastActive))) stats.lastActive = value;
  };

  for (const event of events ?? []) {
    if (!event.player_id) continue;
    const stats = getStats(event.player_id);
    stats.points += Number(event.points_delta) || 0;
    if (event.activity_type === "universe_game") {
      stats.attempts++;
      stats.completed++;
    }
    updateLastActive(stats, event.created_at);
    statsByPlayer.set(event.player_id, stats);
  }

  for (const attempt of attempts ?? []) {
    if (!attempt.player_id) continue;
    const stats = getStats(attempt.player_id);
    stats.attempts++;
    if (attempt.status === "completed") stats.completed++;
    updateLastActive(stats, attempt.completed_at ?? attempt.created_at);
    statsByPlayer.set(attempt.player_id, stats);
  }

  const players = (profiles ?? []).map((profile) => {
    const classInfo = profile.class_id ? classById.get(profile.class_id) : undefined;
    const stats = statsByPlayer.get(profile.id) ?? { points: 0, attempts: 0, completed: 0, lastActive: null };
    return {
      id: profile.id,
      username: profile.username,
      display_name: profile.display_name,
      class_name: classInfo?.name ?? "Belum masuk kelas",
      school_name: classInfo?.school_name ?? "Belum ditentukan",
      points_total: stats.points,
      attempts_total: stats.attempts,
      completed_total: stats.completed,
      last_active: stats.lastActive,
      created_at: profile.created_at,
    };
  }).sort((a, b) => b.points_total - a.points_total || b.completed_total - a.completed_total || a.display_name.localeCompare(b.display_name, "id"));

  const classTotals = new Map();
  const schoolTotals = new Map();
  for (const player of players) {
    if (player.school_name !== "Belum ditentukan") {
      const school = schoolTotals.get(player.school_name) ?? { school_name: player.school_name, players: 0, points: 0 };
      school.players++;
      school.points += player.points_total;
      schoolTotals.set(player.school_name, school);
    }
    if (player.class_name !== "Belum masuk kelas") {
      const key = player.school_name + "::" + player.class_name;
      const group = classTotals.get(key) ?? { class_name: player.class_name, school_name: player.school_name, players: 0, points: 0 };
      group.players++;
      group.points += player.points_total;
      classTotals.set(key, group);
    }
  }

  return {
    players,
    classStandings: [...classTotals.values()].sort((a, b) => b.points - a.points),
    schoolStandings: [...schoolTotals.values()].sort((a, b) => b.points - a.points),
  };
}
