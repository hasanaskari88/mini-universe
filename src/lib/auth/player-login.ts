const PLAYER_CODE_PATTERN = /^[a-z0-9_]{3,20}$/;

export function normalizePlayerCode(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const code = value.trim().toLowerCase();
  return PLAYER_CODE_PATTERN.test(code) ? code : null;
}

/**
 * Supabase Auth accepts email or phone identifiers for password sign-in.
 * Grisan player accounts use a deterministic, non-deliverable .invalid
 * address so students do not need personal email addresses.
 *
 * This address is an internal Auth identifier only. Never send email to it.
 */
export function playerAuthEmail(playerCode: string) {
  return `${playerCode}@players.grisan.invalid`;
}
