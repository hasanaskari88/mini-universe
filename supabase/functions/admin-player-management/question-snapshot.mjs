export const TKA_SNAPSHOT_LIMITS = Object.freeze({
  packages: 100,
  questions: 5000,
  bytes: 8 * 1024 * 1024,
});

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function validateTkaQuestionSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object" || Array.isArray(snapshot)) {
    return { ok: false, reason: "invalid-root" };
  }
  if (snapshot.version !== 1 || !Array.isArray(snapshot.packages)) {
    return { ok: false, reason: "unsupported-version" };
  }
  if (snapshot.packages.length < 1 || snapshot.packages.length > TKA_SNAPSHOT_LIMITS.packages) {
    return { ok: false, reason: "package-count" };
  }

  const bytes = new TextEncoder().encode(JSON.stringify(snapshot)).byteLength;
  if (bytes > TKA_SNAPSHOT_LIMITS.bytes) return { ok: false, reason: "payload-size" };

  let questionCount = 0;
  const packageIds = new Set();
  for (const item of snapshot.packages) {
    if (!item || typeof item !== "object" || Array.isArray(item) ||
        typeof item.id !== "string" || !UUID_PATTERN.test(item.id) ||
        typeof item.title !== "string" || !item.title.trim() ||
        !Array.isArray(item.questions) || item.questions.length < 1 ||
        (item.subtest != null && typeof item.subtest !== "string") ||
        (item.description != null && typeof item.description !== "string") ||
        (item.activity_type != null && typeof item.activity_type !== "string") ||
        (item.target_mode != null && typeof item.target_mode !== "string") ||
        (item.show_results != null && typeof item.show_results !== "boolean") ||
        (item.published_at != null && (typeof item.published_at !== "string" || !Number.isFinite(Date.parse(item.published_at))))) {
      return { ok: false, reason: "invalid-package" };
    }
    if (packageIds.has(item.id)) return { ok: false, reason: "duplicate-package" };
    packageIds.add(item.id);

    const questionIds = new Set();
    for (const question of item.questions) {
      if (!question || typeof question !== "object" || Array.isArray(question) ||
          typeof question.id !== "string" || !UUID_PATTERN.test(question.id) ||
          typeof question.question_type !== "string" || !question.question_type.trim() ||
          (question.sort_order != null && !Number.isInteger(question.sort_order))) {
        return { ok: false, reason: "invalid-question" };
      }
      if (questionIds.has(question.id)) return { ok: false, reason: "duplicate-question" };
      questionIds.add(question.id);
      questionCount += 1;
      if (questionCount > TKA_SNAPSHOT_LIMITS.questions) {
        return { ok: false, reason: "question-count" };
      }
    }
  }

  return { ok: true, packageCount: snapshot.packages.length, questionCount, bytes };
}
