const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

// Presence metadata is the reconnect-safe source for the host's finished roster.
// Only a room member whose presence key matches their playerId may be counted.
export function getFinishedRoomPlayerIds(presenceState, roomPlayerIds) {
  if (!isRecord(presenceState) || !Array.isArray(roomPlayerIds)) return [];
  const allowed = new Set(roomPlayerIds.filter((id) => typeof id === "string" && id.length > 0));
  const finished = new Set();
  for (const [presenceKey, metas] of Object.entries(presenceState)) {
    if (!allowed.has(presenceKey) || !Array.isArray(metas)) continue;
    if (metas.some((meta) => isRecord(meta) && meta.playerId === presenceKey && meta.finished === true)) {
      finished.add(presenceKey);
    }
  }
  return [...finished];
}
