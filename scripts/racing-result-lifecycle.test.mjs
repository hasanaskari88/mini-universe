import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Circuit awards points only after the fifth accepted answer", async () => {
  const handler = await read("../supabase/functions/racing-game/index.ts");
  const answerStart = handler.indexOf('if(body.action==="answer")');
  assert.notEqual(answerStart, -1);
  const answerAction = handler.slice(answerStart);
  assert.match(answerAction, /const right=choice===q\.answer/);
  assert.match(answerAction, /finished=attempt\.current_round>=TOTAL/);
  assert.match(answerAction, /if\(finished\)\{[\s\S]*?admin\.rpc\("complete_racing_attempt"/);
  assert.match(answerAction, /p_expected_round:expectedRound/);
  assert.match(answerAction, /p_correct_count:correctCount,p_boost:boost/);
  assert.match(answerAction, /if\(completeError\)/);
  assert.match(answerAction, /return reply\(\{correct:right,gain,correctCount,boost,finished,points/);
});

test("the completion RPC locks the player's attempt and rejects stale or incomplete results", async () => {
  const migration = await read("../supabase/migrations/20261224015819_add_universe_seasons_and_season_scoped_points.sql");
  const start = migration.indexOf("create or replace function public.complete_racing_attempt");
  const end = migration.indexOf("$function$;", start);
  assert.ok(start >= 0 && end > start);
  const rpc = migration.slice(start, end);
  assert.match(rpc, /where id=p_attempt_id and player_id=p_player_id for update/i);
  assert.match(rpc, /target\.status<>'active' or target\.current_round<>p_expected_round/i);
  assert.match(rpc, /p_expected_round<>5/i);
  assert.match(rpc, /p_correct_count<0 or p_correct_count>5 or p_boost<0 or p_boost>100/i);
  assert.match(rpc, /if target\.attempt_type<>'qualification' then/i);
});

test("Circuit points use the server result and a unique attempt ledger key", async () => {
  const migration = await read("../supabase/migrations/20261224015819_add_universe_seasons_and_season_scoped_points.sql");
  const start = migration.indexOf("create or replace function public.complete_racing_attempt");
  const end = migration.indexOf("$function$;", start);
  const rpc = migration.slice(start, end);
  assert.match(rpc, /reward_points:=p_correct_count\*10\+floor\(p_boost::numeric\/10\)::integer/i);
  assert.match(rpc, /status='completed'/i);
  assert.match(rpc, /'racing:'\|\|p_attempt_id::text/i);
  assert.match(rpc, /on conflict\(reference_key\) do nothing/i);
  assert.match(migration, /revoke all on function public\.complete_racing_attempt[\s\S]*?from public,anon,authenticated/i);
  assert.match(migration, /grant execute on function public\.complete_racing_attempt[\s\S]*?to service_role/i);
});

test("leaving or explicitly failing a Circuit attempt closes it without awarding completion points", async () => {
  const handler = await read("../supabase/functions/racing-game/index.ts");
  const failStart = handler.indexOf('if(body.action==="fail")');
  const answerStart = handler.indexOf('if(body.action==="answer")');
  assert.ok(failStart >= 0 && answerStart > failStart);
  const failAction = handler.slice(failStart, answerStart);
  assert.match(failAction, /admin\.rpc\("fail_racing_attempt"/);
  assert.match(failAction, /p_player_id:userData\.user\.id/);
  assert.doesNotMatch(failAction, /player_point_events|complete_racing_attempt/);

  const leave = await read("../supabase/migrations/20261223050000_allow_safe_room_exit_during_any_phase.sql");
  const start = leave.toLowerCase().indexOf("create or replace function public.leave_racing_room");
  const end = leave.indexOf("$$;", start);
  const leaveRpc = leave.slice(start, end);
  assert.match(leaveRpc, /update public\.racing_attempts[\s\S]*?status = 'failed'/i);
  assert.match(leaveRpc, /delete from public\.racing_room_players/i);
  assert.ok(leaveRpc.indexOf("update public.racing_attempts") < leaveRpc.indexOf("delete from public.racing_room_players"));
  assert.doesNotMatch(leaveRpc, /insert into public\.player_point_events/i);
});

test("the Circuit finish screen is reached after the server records the fifth answer", async () => {
  const page = await read("../app/racing/page.tsx");
  const scene = await read("../app/components/three-racing-scene.tsx");
  assert.match(page, /setFinished\(result\.finished\); setPoints\(result\.points\)/);
  assert.match(page, /if \(finished\) \{ setFinishRun\(true\); setPaused\(false\); return; \}/);
  assert.match(page, /onFinish=\{finishRace\}/);
  assert.match(scene, /finishGate/);
  assert.match(scene, /onFinish\?\.\(\)/);
  assert.match(page, /\+\{points \?\? 0\} POIN/);
});

test("room exits use the safe lobby leave action and keep an actionable error state", async () => {
  const page = await read("../app/racing/page.tsx");
  assert.match(page, /body: \{ action: "leave", roomId \}/);
  assert.match(page, /data\?\.left !== true/);
  assert.match(page, /setRoomExitError\(data\?\.error/);
  assert.match(page, /className="buto-exit buto-room-exit"/);
  assert.match(page, /onClick=\{\(\) => void leaveCurrentRoom\(\)\}/);
});


test("room results rank completed racers by correct answers, points, then elapsed time", async () => {
  const lobby = await read("../supabase/functions/racing-lobby/index.ts");
  assert.match(lobby, /const score = \(a: RaceAttemptRow\) => a\.correct_count \* 10 \+ Math\.floor\(a\.boost \/ 10\)/);
  assert.match(lobby, /const ranked = raceAttempts\.filter\(a=>a\.status==="completed"\)\.sort\(\(a,b\)=>b\.correct_count-a\.correct_count\|\|score\(b\)-score\(a\)\|\|elapsed\(a\)-elapsed\(b\)/);
  assert.match(lobby, /const rank = new Map\(ranked\.map\(\(a,i\)=>\[a\.player_id,i\+1\]\)\)/);
  assert.match(lobby, /rank:rank\.get\(a\.player_id\)\?\?null/);
});

test("room is marked finished only when every started race attempt is completed or failed", async () => {
  const game = await read("../supabase/functions/racing-game/index.ts");
  assert.match(game, /attempts\?\.length>=2&&attempts\.every\(\(item:\{status:string\}\)=>\["completed","failed"\]\.includes\(item\.status\)\)/);
  assert.match(game, /update\(\{status:"finished",updated_at:new Date\(\)\.toISOString\(\)\}\)/);
  assert.match(game, /\.eq\("id",roomId\)\.in\("status",\["starting","racing"\]\)/);
});

test("room result panel shows interim and final outcomes without ranking unfinished players", async () => {
  const room = await read("../app/lounge/room.tsx");
  assert.match(room, /const ownRaceFinished = myRaceResult\?\.status === "completed" \|\| myRaceResult\?\.status === "failed"/);
  assert.match(room, /room\.status === "finished" \? "HASIL BALAPAN" : "HASIL SEMENTARA"/);
  assert.match(room, /result\.rank \? `#\$\{result\.rank\}` : "—"/);
  assert.match(room, /result\.correctCount\}\/5 benar/);
  assert.match(room, /result\.status === "failed" \? "Belum menyelesaikan balapan" : "Sedang balapan"/);
});


test("leaving an unfinished solo Circuit closes its attempt before navigating to Lounge", async () => {
  const page = await read("../app/racing/page.tsx");
  assert.match(page, /async function navigateToLounge\(\)/);
  assert.match(page, /if \(attemptId && started && !finished\)/);
  assert.match(page, /body: \{ action: "fail", attemptId \}/);
  assert.match(page, /if \(invokeError \|\| data\?\.error\)/);
  assert.match(page, /setError\(data\?\.error \|\| invokeError\?\.message/);
  assert.match(page, /router\.push\("\/lounge"\)/);
});

test("all Circuit header exits use the same cleanup path and completed room results stay available", async () => {
  const page = await read("../app/racing/page.tsx");
  const navigation = page.slice(page.indexOf("async function navigateToLounge"), page.indexOf("const openQuizGate"));
  assert.match(navigation, /if \(roomId\)/);
  assert.match(navigation, /if \(finished\) \{ router\.push\("\/lounge"\); return; \}/);
  assert.match(navigation, /await leaveCurrentRoom\(\)/);
  assert.match(navigation, /body: \{ action: "fail", attemptId \}/);
  assert.match(page, /onClick=\{event => \{ event\.preventDefault\(\); void navigateToLounge\(\); \}\}/);
  assert.equal((page.match(/void navigateToLounge\(\)/g) || []).length, 3);
});


test("solo exit failures remain visible outside the quiz panel", async () => {
  const page = await read("../app/racing/page.tsx");
  assert.match(page, /setRoomExitError\(data\?\.error \|\| invokeError\?\.message \|\| "Balapan belum dapat ditutup\. Coba lagi\."\)/);
  const roomExitError = page.indexOf('{roomExitError ? <div className="buto-room-exit-error" role="alert">');
  const header = page.indexOf('<header className="racing-header">');
  assert.ok(roomExitError >= 0 && header > roomExitError);
  const roomBranch = page.indexOf('{roomId ? (');
  const soloExitLink = page.indexOf('aria-label="Kembali ke Lounge">← Lounge</Link>}', roomBranch);
  assert.ok(soloExitLink > roomBranch && roomExitError > soloExitLink && header > roomExitError);
});


test("room sync failures do not turn an already committed Circuit result into a failed answer response", async () => {
  const handler = await read("../supabase/functions/racing-game/index.ts");
  const syncStart = handler.indexOf("async function syncRoomRaceStatus");
  const syncEnd = handler.indexOf("\nDeno.serve", syncStart);
  const sync = handler.slice(syncStart, syncEnd);
  assert.match(sync, /if\(roomError\)throw new Error\("room_status_lookup_failed"\)/);
  assert.match(sync, /if\(updateError\)throw new Error\("room_start_sync_failed"\)/);
  assert.match(sync, /if\(attemptError\)throw new Error\("room_attempt_lookup_failed"\)/);
  assert.match(sync, /if\(finishError\)throw new Error\("room_finish_sync_failed"\)/);

  const answerStart = handler.indexOf('if(body.action==="answer")');
  const answer = handler.slice(answerStart);
  assert.match(answer, /if\(finished\)\{[\s\S]*?complete_racing_attempt/);
  assert.match(answer, /let roomSyncPending=false;[\s\S]*?try \{ await syncRoomRaceStatus\(admin,attempt\.room_id\); \}[\s\S]*?catch \{ roomSyncPending=true; \}/);
  assert.match(answer, /nextQuestion:next,roomSyncPending/);
});

test("completed room status can be reconciled on the next room reconnect even when no attempt is stale", async () => {
  const handler = await read("../supabase/functions/racing-game/index.ts");
  assert.match(handler, /if\(filters\.roomId\)affectedRooms\.add\(filters\.roomId\);\s*for\(const roomId of affectedRooms\)await syncRoomRaceStatus\(admin,roomId\)/);
});
