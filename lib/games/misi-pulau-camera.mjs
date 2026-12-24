export const CAMERA_FOLLOW_CONFIG = Object.freeze({
  deadZone: 3.5,
  positionDamping: 2.0,
  maxFollowSpeed: 4.5,
  rotationDamping: 2.4,
  maxRotationSpeed: 1.1,
});

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function stepCameraFollow(state, target, deltaSeconds) {
  const dt = clamp(Number.isFinite(deltaSeconds) ? deltaSeconds : 0, 0, 0.05);
  const dx = target.x - state.x;
  const dz = target.z - state.z;
  const distance = Math.hypot(dx, dz);
  let x = state.x;
  let z = state.z;

  if (distance > CAMERA_FOLLOW_CONFIG.deadZone && distance > 0) {
    const excess = distance - CAMERA_FOLLOW_CONFIG.deadZone;
    const dampedStep = excess * (1 - Math.exp(-CAMERA_FOLLOW_CONFIG.positionDamping * dt));
    const step = Math.min(excess, dampedStep, CAMERA_FOLLOW_CONFIG.maxFollowSpeed * dt);
    x += (dx / distance) * step;
    z += (dz / distance) * step;
  }

  const angleDelta = Math.atan2(
    Math.sin(target.yaw - state.yaw),
    Math.cos(target.yaw - state.yaw),
  );
  const dampedAngle = angleDelta * (1 - Math.exp(-CAMERA_FOLLOW_CONFIG.rotationDamping * dt));
  const angleStep = clamp(
    dampedAngle,
    -CAMERA_FOLLOW_CONFIG.maxRotationSpeed * dt,
    CAMERA_FOLLOW_CONFIG.maxRotationSpeed * dt,
  );

  return {
    x,
    z,
    yaw: Math.atan2(Math.sin(state.yaw + angleStep), Math.cos(state.yaw + angleStep)),
  };
}
