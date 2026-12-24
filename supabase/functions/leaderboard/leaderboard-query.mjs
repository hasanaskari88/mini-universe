export function chunkPlayerIds(playerIds, chunkSize = 100) {
  const unique = [...new Set((playerIds ?? []).filter((id) => typeof id === "string" && id.length > 0))];
  const size = Number.isInteger(chunkSize) && chunkSize >= 1 ? Math.min(500, chunkSize) : 100;
  const chunks = [];
  for (let index = 0; index < unique.length; index += size) {
    chunks.push(unique.slice(index, index + size));
  }
  return chunks;
}
