export function cameraRelativeMovement(input, cameraYaw) {
  const x = Number.isFinite(input?.x) ? input.x : 0;
  const y = Number.isFinite(input?.y) ? input.y : 0;
  const magnitude = Math.hypot(x, y);
  if (magnitude < 1e-9 || !Number.isFinite(cameraYaw)) return { x: 0, z: 0 };
  const side = x / magnitude;
  const forward = -y / magnitude;
  const sin = Math.sin(cameraYaw);
  const cos = Math.cos(cameraYaw);
  return {
    x: side * cos + forward * sin,
    z: -side * sin + forward * cos,
  };
}

export function elapsedAfterPause(startedAt, pausedElapsedMs, now) {
  if (![startedAt, pausedElapsedMs, now].every(Number.isFinite) || pausedElapsedMs < 0) {
    throw new RangeError("Invalid pause timing");
  }
  return Math.max(0, Math.floor(pausedElapsedMs));
}

export function resumeStartedAt(pausedElapsedMs, now) {
  if (![pausedElapsedMs, now].every(Number.isFinite) || pausedElapsedMs < 0) {
    throw new RangeError("Invalid pause timing");
  }
  return Math.floor(now - pausedElapsedMs);
}
