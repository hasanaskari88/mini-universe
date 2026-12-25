export function hasTkaIdentity(user) {
  if (!user || typeof user !== "object") return false;

  const appMetadata = user.app_metadata && typeof user.app_metadata === "object"
    ? user.app_metadata
    : {};
  const providers = Array.isArray(appMetadata.providers) ? appMetadata.providers : [];
  const identities = Array.isArray(user.identities) ? user.identities : [];

  return appMetadata.provider === "custom:tka" ||
    providers.includes("custom:tka") ||
    identities.some((identity) =>
      identity && typeof identity === "object" && identity.provider === "custom:tka"
    );
}
