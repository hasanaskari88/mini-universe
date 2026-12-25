export type TkaQuestionSnapshotValidation =
  | { ok: true; packageCount: number; questionCount: number; bytes: number }
  | { ok: false; reason: string };
export declare function validateTkaQuestionSnapshot(snapshot: unknown): TkaQuestionSnapshotValidation;
