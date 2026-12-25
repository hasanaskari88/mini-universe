export declare const TKA_SNAPSHOT_LIMITS: Readonly<{
  packages: number;
  questions: number;
  bytes: number;
}>;
export type TkaQuestionSnapshotValidation =
  | { ok: true; packageCount: number; questionCount: number; bytes: number }
  | { ok: false; reason: string };
export declare function validateTkaQuestionSnapshot(snapshot: unknown): TkaQuestionSnapshotValidation;
