import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Hub Game result page creates and completes a server-owned session", async () => {
  const page = await read("../app/games/play/[slug]/page.tsx");
  assert.match(page, /action: "start", slug/);
  assert.match(page, /launchBySlug\[slug\] === launch/);
  assert.match(page, /action: "complete", sessionId: result\.sessionId, answers: result\.answers/);
  assert.match(page, /value\.sessionId !== sessionId/);
  assert.match(page, /value\.answers\.length > 5/);
  assert.doesNotMatch(page, /record_universe_game_result/);
  assert.doesNotMatch(page, /p_points:/);
});

test("iframe bridge only accepts a parent session and submits answer indexes", async () => {
  const bridge = await read("../public/games/universe-result-bridge.js");
  assert.match(bridge, /event\.source !== window\.parent/);
  assert.match(bridge, /event\.origin !== window\.location\.origin/);
  assert.match(bridge, /grisan-universe:game-session/);
  assert.match(bridge, /sessionId: activeSession\.sessionId/);
  assert.match(bridge, /answers: result\.answers\.slice\(\)/);\n  assert.match(bridge, /result\.answers\.length > 5/);
  assert.doesNotMatch(bridge, /points:/);
});

test("both standalone games submit answered prefixes, never client points", async () => {
  const macan = await read("../public/games/dikejar-macan.html");
  assert.match(macan, /const selectedAnswers = \[\]/);
  assert.match(macan, /selectedAnswers\.push\(idx\)/);
  assert.match(macan, /function reportUniverseResult\(\) \{\s*if \(resultReported\) return;/);
  assert.match(macan, /answers: selectedAnswers/);
  assert.match(macan, /selectedAnswers\.length = 0/);
  assert.doesNotMatch(macan, /points: correctAnswers \* 10/);

  const sirkus = await read("../public/games/sirkus-3d.html");
  assert.match(sirkus, /const selectedAnswers = \[\]/);
  assert.match(sirkus, /selectedAnswers\[nextQuizIndex\] = selectedIdx/);
  assert.match(sirkus, /function reportUniverseResult\(\) \{\s*if \(resultReported\) return;/);
  assert.match(sirkus, /answers: selectedAnswers/);
  assert.match(sirkus, /selectedAnswers\.length = 0/);
  assert.doesNotMatch(sirkus, /points: ringsCleared \* 10/);
});

test("server validates answers against the session snapshot and records through the server RPC", async () => {
  const edge = await read("../supabase/functions/universe-games/index.ts");
  assert.match(edge, /action === "start"/);
  assert.match(edge, /action === "complete"/);
  assert.match(edge, /complete_universe_game_session/);
  assert.match(edge, /p_answers: answers/);
  assert.match(edge, /p_player_id: userData\.user\.id/);
});

test("legacy browser-callable arbitrary-points RPC is revoked", async () => {
  const migration = await read("../supabase/migrations/20261226043801_revoke_untrusted_universe_game_result.sql");
  assert.match(migration, /revoke all on function public\.record_universe_game_result/);
  assert.match(migration, /from public, anon, authenticated, service_role/i);
});

test("the browser quiz banks match the server snapshots question-for-question", async () => {
  const migration = await read("../supabase/migrations/20261224021438_add_dynamic_universe_game_registry.sql");
  const cases = [
    ["dikejar-macan", "../public/games/dikejar-macan.html"],
    ["charlie-sirkus-3d", "../public/games/sirkus-3d.html"],
  ];
  for (const [slug, file] of cases) {
    const html = await read(file);
    const quizMatch = html.match(/const QUIZ_DATA = (\[[\s\S]*?\]);/);
    assert.ok(quizMatch, slug + " quiz data exists");
    const browserQuestions = JSON.parse(JSON.stringify(vm.runInNewContext("(" + quizMatch[1] + ")")));
    const seedMatch = migration.match(new RegExp("'" + slug + "'[\\s\\S]*?(\\[\\s*\\{[\\s\\S]*?\\}\\s*\\])'::jsonb"));
    assert.ok(seedMatch, slug + " server question snapshot exists");
    const serverQuestions = JSON.parse(seedMatch[1]).map(question => ({ prompt: question.prompt, options: question.options, answerIndex: question.answerIndex }));
    assert.deepEqual(
      browserQuestions.map(question => ({
        prompt: question.question,
        options: question.options,
        answerIndex: question.answer,
      })),
      serverQuestions,
      slug + " browser and server questions stay aligned"
    );
  }
});

test("server completion computes correctness and reward from the stored question snapshot", async () => {
  const sql = await read("../supabase/migrations/20261224021438_add_dynamic_universe_game_registry.sql");
  assert.match(sql, /selected_index = \(question ->> 'answerIndex'\)::integer/);
  assert.match(sql, /reward_points := correct_total \* target\.points_per_correct/);
  assert.match(sql, /on conflict \(reference_key\) do nothing/);
});

test("partial HTML game results are accepted and completed idempotently", async () => {
  const edge = await read("../supabase/functions/universe-games/index.ts");
  const migration = await read("../supabase/migrations/20261226052000_allow_partial_html_game_results.sql");
  assert.match(edge, /answers\.length > 20/);
  assert.match(migration, /jsonb_array_length\(p_answers\) > target\.total_questions/);
  assert.match(migration, /if answer_value is not null then/);
  assert.match(migration, /'duplicate', true/);
  assert.match(migration, /'duplicate', false/);
  assert.match(migration, /'totalQuestions', target\.total_questions/);
  assert.match(migration, /for update/);
});
