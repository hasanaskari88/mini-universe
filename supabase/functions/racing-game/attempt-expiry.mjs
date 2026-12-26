export const RACING_ATTEMPT_IDLE_TIMEOUT_MS = 2 * 60 * 60 * 1000;

export function getStaleAttemptCutoff(now = Date.now()) {
  return new Date(now - RACING_ATTEMPT_IDLE_TIMEOUT_MS).toISOString();
}
