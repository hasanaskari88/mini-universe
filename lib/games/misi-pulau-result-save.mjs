/** Return whether a newer completed run must wait behind the current result write. */
export function shouldQueueMissionResultSave(latestRun, inFlightRunId, savedRunId) {
  return Boolean(
    latestRun &&
    latestRun.status === "won" &&
    typeof latestRun.matchId === "string" &&
    latestRun.matchId &&
    latestRun.matchId !== inFlightRunId &&
    latestRun.matchId !== savedRunId
  );
}
