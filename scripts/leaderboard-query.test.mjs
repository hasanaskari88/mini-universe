import test from "node:test";
import assert from "node:assert/strict";
import { chunkPlayerIds } from "../supabase/functions/leaderboard/leaderboard-query.mjs";

test("leaderboard player IDs are deduplicated and chunked without losing order", () => {
  const ids = Array.from({ length: 235 }, (_, index) => "player-" + index);
  const chunks = chunkPlayerIds([...ids, ids[2], "", null]);
  assert.deepEqual(chunks.map((chunk) => chunk.length), [100, 100, 35]);
  assert.deepEqual(chunks.flat(), ids);
});

test("leaderboard chunk size is bounded and invalid values fall back safely", () => {
  assert.deepEqual(chunkPlayerIds(["a", "b", "c"], 2), [["a", "b"], ["c"]]);
  assert.deepEqual(chunkPlayerIds(["a", "b"], 0), [["a", "b"]]);
  assert.deepEqual(chunkPlayerIds(["a", "b"], 9999), [["a", "b"]]);
  assert.deepEqual(chunkPlayerIds([], 10), []);
});
