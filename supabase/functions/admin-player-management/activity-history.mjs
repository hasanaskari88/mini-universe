export function mapRaceHistory(attempt, profile, classInfo) {
  return {
    id: attempt.id,
    username: profile?.username ?? "akun tidak ditemukan",
    display_name: profile?.display_name ?? "Pemain",
    class_name: classInfo?.name ?? "—",
    school_name: classInfo?.school_name ?? "—",
    attempt_type: attempt.attempt_type,
    status: attempt.status,
    correct_count: Number(attempt.correct_count) || 0,
    boost: Number(attempt.boost) || 0,
    points: (Number(attempt.correct_count) || 0) * 10 + Math.floor((Number(attempt.boost) || 0) / 10),
    game_title: null,
    elapsed_ms: attempt.elapsed_ms,
    created_at: attempt.created_at,
    completed_at: attempt.completed_at,
  };
}

export function mapGameHistory(event, profile, classInfo) {
  const match = String(event.reason ?? "").match(/^(.*): (?:skor \d+, benar )?(\d+)[/](\d+)(?: jawaban benar| soal,.*)?$/);
  return {
    id: event.id,
    username: profile?.username ?? "akun tidak ditemukan",
    display_name: profile?.display_name ?? "Pemain",
    class_name: classInfo?.name ?? "—",
    school_name: classInfo?.school_name ?? "—",
    attempt_type: "game",
    status: "completed",
    correct_count: Number(match?.[2] ?? 0),
    total_questions: Number(match?.[3] ?? 0),
    boost: 0,
    points: Number(event.points_delta) || 0,
    game_title: match?.[1] ?? "Game Universe",
    elapsed_ms: null,
    created_at: event.created_at,
    completed_at: event.created_at,
  };
}

export function sortActivityHistory(entries, sort = "newest") {
  const time = (entry) => Date.parse(entry.created_at) || 0;
  return [...entries].sort((a, b) => {
    if (sort === "score" && b.correct_count !== a.correct_count) return b.correct_count - a.correct_count;
    const delta = time(a) - time(b);
    if (delta !== 0) return sort === "oldest" ? delta : -delta;
    return String(a.id).localeCompare(String(b.id));
  });
}

export function pageActivityHistory(entries, page = 0, pageSize = 20, sort = "newest") {
  const safePage = Math.max(0, Math.min(1000, Number.isInteger(page) ? page : 0));
  const ordered = sortActivityHistory(entries, sort);
  const start = safePage * pageSize;
  return {
    items: ordered.slice(start, start + pageSize),
    total: ordered.length,
    page: safePage,
    pageSize,
  };
}
