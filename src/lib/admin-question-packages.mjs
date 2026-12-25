export function filterAndSortQuestionPackages(packages, options = {}) {
  const search = typeof options.search === "string" ? options.search.trim().toLocaleLowerCase("id-ID") : "";
  const includeEmpty = options.includeEmpty === true;
  const sort = options.sort === "title" ? "title" : "question-count";
  return [...(Array.isArray(packages) ? packages : [])]
    .filter((item) => {
      const count = Number(item?.question_count) || 0;
      if (!includeEmpty && count <= 0) return false;
      if (!search) return true;
      return [item?.title, item?.subtest, item?.activity_type, item?.target_mode]
        .some((value) => typeof value === "string" && value.toLocaleLowerCase("id-ID").includes(search));
    })
    .sort((a, b) => {
      if (sort === "title") {
        return String(a?.title ?? "").localeCompare(String(b?.title ?? ""), "id-ID") || String(a?.id ?? "").localeCompare(String(b?.id ?? ""));
      }
      return (Number(b?.question_count) || 0) - (Number(a?.question_count) || 0)
        || String(a?.title ?? "").localeCompare(String(b?.title ?? ""), "id-ID")
        || String(a?.id ?? "").localeCompare(String(b?.id ?? ""));
    });
}
