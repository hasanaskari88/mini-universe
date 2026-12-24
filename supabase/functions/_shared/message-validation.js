export type MessageValidation =
  | { ok: true; text: string }
  | { ok: false; reason: "empty" | "too_long" | "link" };

export function normalizeMessageText(value: unknown, maxLength: number): MessageValidation {
  if (typeof value !== "string") return { ok: false, reason: "empty" };
  const text = value
    .replace(/[\\u0000-\\u001f\\u007f]/g, " ")
    .replace(/\\s+/g, " ")
    .trim();
  if (!text) return { ok: false, reason: "empty" };
  if (text.length > maxLength) return { ok: false, reason: "too_long" };
  if (/https?:\\/\\/|www\\./i.test(text)) return { ok: false, reason: "link" };
  return { ok: true, text };
}
