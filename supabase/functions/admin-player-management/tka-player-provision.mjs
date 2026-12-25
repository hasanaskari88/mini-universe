const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function firstText(values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value;
  }
  return "";
}

export function buildTkaPlayerProfile(user) {
  if (!user || typeof user !== "object" || typeof user.id !== "string" || !UUID_PATTERN.test(user.id)) {
    return { ok: false, reason: "invalid-user" };
  }

  const appMetadata = user.app_metadata && typeof user.app_metadata === "object" ? user.app_metadata : {};
  const providers = Array.isArray(appMetadata.providers) ? appMetadata.providers : [];
  const identities = Array.isArray(user.identities) ? user.identities : [];
  const hasTkaIdentity =
    appMetadata.provider === "custom:tka" ||
    providers.includes("custom:tka") ||
    identities.some((identity) => identity && identity.provider === "custom:tka");

  if (!hasTkaIdentity) return { ok: false, reason: "not-tka-identity" };

  const userMetadata = user.user_metadata && typeof user.user_metadata === "object" ? user.user_metadata : {};
  const rawName = firstText([
    userMetadata.full_name,
    userMetadata.name,
    userMetadata.display_name,
    userMetadata.username,
  ]);
  const displayName = rawName
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40) || "Pemain TKA";

  const username = "tka_" + user.id.replace(/-/g, "").slice(0, 16);
  return {
    ok: true,
    profile: {
      id: user.id,
      username,
      display_name: displayName,
      role: "player",
      class_id: null,
    },
  };
}
