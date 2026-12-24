export type CameraRelativeInput = { x: number; y: number };
export function cameraRelativeMovement(input: CameraRelativeInput, cameraYaw: number): { x: number; z: number };
export function resumeStartedAt(pausedElapsedMs: number, now: number): number;
export function cameraViewYaw(viewDirection: {x:number;z:number}): number;
