export type CameraFollowState = { x: number; z: number; yaw: number };
export type CameraFollowTarget = { x: number; z: number; yaw: number };
export const CAMERA_FOLLOW_CONFIG: Readonly<{
  deadZone: number;
  positionDamping: number;
  maxFollowSpeed: number;
  rotationDamping: number;
  maxRotationSpeed: number;
}>;
export function stepCameraFollow(state: CameraFollowState, target: CameraFollowTarget, deltaSeconds: number): CameraFollowState;
