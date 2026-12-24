import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../app/admin/activity/dashboard.tsx", import.meta.url), "utf8");

test("season list is loaded once per dashboard mount and can still be refreshed manually", () => {
  assert.match(source, /\[seasonLoaded,setSeasonLoaded\]=useState\(false\)/);
  assert.match(source, /if\(tab==="season"&&!seasonLoaded\)void loadSeasons\(\)/);
  assert.match(source, /onClick=\{\(\)=>void loadSeasons\(\)\}/);
  assert.match(source, /setSeasons\(result\?\.seasons\?\?\[\]\);setSeasonLoaded\(true\)/);
});

test("creating a season does not reload unrelated activity summary and history", () => {
  assert.match(source, /setSeasonName\\("\\");setSeasonConfirm\(false\);await loadSeasons\(\);setSeasonBusy\(false\)/);
  assert.doesNotMatch(source, /await loadSeasons\(\);await refreshAll\(0\)/);
});
