export type QuestionPackageSummary = {
  id: string;
  title: string;
  subtest?: string | null;
  activity_type?: string | null;
  target_mode?: string | null;
  question_count: number;
};
export function filterAndSortQuestionPackages<T extends QuestionPackageSummary>(
  packages: T[],
  options?: { search?: string; includeEmpty?: boolean; sort?: "question-count" | "title" }
): T[];
