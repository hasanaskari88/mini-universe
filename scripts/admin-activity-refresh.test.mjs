import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../app/admin/activity/dashboard.tsx", import.meta.url), "utf8");
const refreshStart = source.indexOf("const refreshAll=useCallback");
const refreshEnd = source.indexOf("const loadHistory=useCallback", refreshStart);
const summaryRefresh = source.slice(refreshStart, refreshEnd);

test("initial and summary refresh only request the summary action", () => {
  assert.match(summaryRefresh, /action:"activity-summary"/);
  assert.doesNotMatch(summaryRefresh, /activity-history|activity-player-standings/);
  assert.match(source, /useEffect\(\(\)=>\{void refreshAll\(\);\},\[\]\)/);
});

test("toolbar refresh requests only the active tab data", () => {
  assert.match(source, /tab==="season"\?loadSeasons\(\)/);
  assert.match(source, /\["peserta","kelas","sekolah"\]\.includes\(tab\)\?loadPlayerSummary\(\)/);
  assert.match(source, /tab==="riwayat"\?loadHistory\(0\):refreshAll\(\)/);
});

test("history remains available through its dedicated filtered action", () => {
  assert.match(source, /action:"activity-history",historyPage:page,historyStatus,historyType,historySort,historySearch/);
});
