import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const safeExitSql = read("../supabase/migrations/20261223050000_allow_safe_room_exit_during_any_phase.sql");
const optionalReadySql = read("../supabase/migrations/20261224011037_make_room_ready_optional.sql");
const completionSql = read("../supabase/migrations/20261222053651_atomic_racing_completion_and_five_question_limits.sql");
const roomBroadcastSql = read("../supabase/migrations/20261222041658_harden_room_lifecycle_and_server_broadcasts.sql");
const lobby = read("../supabase/functions/racing-lobby/index.ts");
const lounge = read("../app/lounge/room.tsx");
const racing = read("../app/racing/page.tsx");
const racingGame = read("../supabase/functions/racing-game/index.ts");
const racingLobby = read("../supabase/functions/racing-lobby/index.ts");

function sqlFunction(source, name) {
  const start = source.toLowerCase().indexOf("create or replace function public." + name);
  assert.notEqual(start, -1, `missing SQL function ${name}`);
  const end = source.indexOf("$$;", start);
  assert.notEqual(end, -1, `unterminated SQL function ${name}`);
  return source.slice(start, end + 3);
}

test("leaving any room phase closes the player's active attempt before membership removal", () => {
  const leave = sqlFunction(safeExitSql, "leave_racing_room");
  const failAttempt = leave.indexOf("update public.racing_attempts");
  const removeMember = leave.indexOf("delete from public.racing_room_players");
  assert.ok(failAttempt >= 0 && removeMember > failAttempt);
  assert.match(leave, /status\s*=\s*'failed'/i);
  assert.match(leave, /and status\s*=\s*'active'/i);
  assert.match(leave, /and attempt_type in\s*\('qualification',\s*'race'\)/i);
  assert.match(leave, /completed_at\s*=\s*leave_time/i);
  assert.match(leave, /elapsed_ms\s*=\s*greatest/i);
});

test("host departure promotes the oldest remaining member or deletes an empty room", () => {
  const leave = sqlFunction(safeExitSql, "leave_racing_room");
  assert.match(leave, /if target_room\.host_player_id = p_player_id then/i);
  assert.match(leave, /order by joined_at asc, player_id asc\s+limit 1/i);
  assert.match(leave, /update public\.racing_rooms\s+set host_player_id = next_host/i);
  assert.match(leave, /if next_host is null then\s+delete from public\.racing_rooms/i);
});

test("room becomes finished once no race attempts remain active", () => {
  const leave = sqlFunction(safeExitSql, "leave_racing_room");
  assert.match(leave, /target_room\.status in\s*\('starting',\s*'racing'\)/i);
  assert.match(leave, /not exists\s*\([\s\S]*?attempt_type = 'race' and status = 'active'/i);
  assert.match(leave, /set status = 'finished'/i);
});

test("room start is idempotent and readiness is intentionally not a start gate", () => {
  const start = sqlFunction(optionalReadySql, "start_racing_room");
  assert.match(start, /if target_room\.status in\s*\('starting',\s*'racing'\) then/i);
  assert.match(start, /return jsonb_build_object\([\s\S]*?'attempts', result_rows/i);
  assert.match(start, /if target_room\.host_player_id <> p_host_player_id then raise exception 'host_only'/i);
  assert.match(start, /if member_count < 2 then raise exception 'minimum_two_players'/i);
  assert.doesNotMatch(start, /is_ready|ready_count/i);
});

test("room changes broadcast invalidations and clients reload authoritative snapshots after reconnect", () => {
  assert.match(roomBroadcastSql, /create trigger racing_room_players_broadcast_changes after insert or update or delete/i);
  assert.match(roomBroadcastSql, /create trigger racing_rooms_broadcast_changes after update of host_player_id, status/i);
  assert.match(roomBroadcastSql, /realtime\.send\([\s\S]*?'room_changed'/i);
  assert.match(lobby, /if \(action === "leave"\)[\s\S]*?admin\.rpc\("leave_racing_room"/);
  assert.match(lounge, /channel\.on\("broadcast", \{ event: "room_changed" \}/);
  assert.match(lounge, /if \(status === "SUBSCRIBED"\)[\s\S]*?refreshRoom\(room\.id\)/);
  assert.match(lounge, /if \(alive && channel\)[\s\S]*?channel\.presenceState\(\)/);
});

test("race clients restore peer kart positions through fresh periodic broadcasts after channel reconnect", () => {
  assert.match(racing, /channel\.on\("broadcast", \{ event: "kart_position" \}/);
  assert.match(racing, /channel\.subscribe\(status =>/);
  assert.match(racing, /setInterval\(\(\) => \{[\s\S]*?channel\.send\([\s\S]*?event: "kart_position"/);
  assert.match(racing, /setRemotePlayers\(current => current\.filter\(player => Date\.now\(\) - player\.updatedAt < 3000\)\)/);
});

test("15-player room capacity is supported by the database contract and client peer roster", () => {
  const capacity = read("../supabase/migrations/20261223010000_expand_racing_room_capacity_to_15.sql");
  assert.ok(capacity.includes("check (max_players between 2 and 15)"));
  assert.ok(capacity.includes("values (p_room_code, p_host_player_id, p_grade, 15)"));
  assert.ok(racing.includes("gridPosition: Math.max(1, Math.min(15, Number(payload.gridPosition) || 1))"));
  assert.ok(racing.includes("setRemotePlayers(current => [...current.filter(item => item.playerId !== remote.playerId), remote])"));
  assert.ok(racing.includes("Date.now() - player.updatedAt < 3000"));
});


test("Hub Game and Misi Pulau starts re-check current host atomically with the waiting-to-start transition", () => {
  const starts = [...lobby.matchAll(/if \(action === "start_hub_game_room"\)[\s\S]*?if \(action === "start_misi_pulau"\)[\s\S]*?if \(action === "finish_misi_pulau"\)/g)];
  assert.equal(starts.length, 1, "both start handlers remain in the expected lobby section");
  const section = starts[0][0];
  const updates = [...section.matchAll(/\.update\(\{ status: "starting"[\s\S]*?\.maybeSingle\(\);/g)];
  assert.equal(updates.length, 2, "both room start handlers must use a conditional update");
  for (const update of updates) {
    assert.match(update[0], /\.eq\("status", "waiting"\)/);
    assert.match(update[0], /\.eq\("host_player_id", userId\)/);
  }
});


test("Misi Pulau finish re-checks current host atomically with the starting-to-finished transition", () => {
  const start = lobby.indexOf('if (action === "finish_misi_pulau")');
  const end = lobby.indexOf('if (action === "chat")', start);
  assert.ok(start >= 0 && end > start);
  const finish = lobby.slice(start, end);
  const update = finish.match(/\.update\(\{ status: "finished"[\s\S]*?\.maybeSingle\(\);/);
  assert.ok(update, "finish handler must conditionally update the room");
  assert.match(update[0], /\.eq\("status", "starting"\)/);
  assert.match(update[0], /\.eq\("host_player_id", userId\)/);
});


test("Circuit room start/reconnect is membership-scoped and returns only the caller's attempt", () => {
  const start = racingGame.indexOf('if(body.action==="start_room")');
  const end = racingGame.indexOf('if(body.action==="start"){', start);
  assert.ok(start >= 0 && end > start, "start_room action remains bounded before solo start");
  const action = racingGame.slice(start, end);
  assert.match(action, /from\("racing_room_players"\)[\s\S]*?\.eq\("room_id",roomId\)\.eq\("player_id",userData\.user\.id\)/);
  assert.match(action, /if\(ownMemberError\|\|!ownMembership\)return reply\(\{error:"Kamu bukan anggota room ini\."/);
  assert.match(action, /if\(room\.status==="waiting"&&room\.host_player_id!==userData\.user\.id\)/);
  assert.match(action, /p_host_player_id:userData\.user\.id/);
  assert.ok(action.includes("const ownAttempt=(session.attempts||[]).find((entry:{playerId:string})=>entry.playerId===userData.user.id)"));
  assert.match(action, /attemptId:ownAttempt\.attemptId[\s\S]*?question:publicQuestion\(ownAttempt\.question/);
  assert.doesNotMatch(action, /return reply\(\{[^}]*attempts:session\.attempts/);

  const rpc = sqlFunction(optionalReadySql, "start_racing_room");
  assert.ok(optionalReadySql.includes("revoke all on function public.start_racing_room(uuid, uuid, jsonb) from public, anon, authenticated;"));
  assert.ok(optionalReadySql.includes("grant execute on function public.start_racing_room(uuid, uuid, jsonb) to service_role;"));
});

test("Circuit room standings rank completed attempts only with deterministic tie-breaks", () => {
  const viewStart = racingLobby.indexOf("function roomView(");
  const viewEnd = racingLobby.indexOf("\nasync function getRoom", viewStart);
  assert.ok(viewStart >= 0 && viewEnd > viewStart);
  const view = racingLobby.slice(viewStart, viewEnd);
  assert.match(view, /raceAttempts\.filter\(a=>a\.status==="completed"\)/);
  assert.match(view, /b\.correct_count-a\.correct_count\|\|score\(b\)-score\(a\)\|\|elapsed\(a\)-elapsed\(b\)\|\|displayName\(a\)\.localeCompare\(displayName\(b\),"id"\)/);
  assert.match(view, /rank:rank\.get\(a\.player_id\)\?\?null/);
  assert.match(view, /status:a\.status/);
});


test("Misi Pulau failed-start rollback is scoped to the exact match and original host", () => {
  const start = lobby.indexOf('if (action === "start_misi_pulau")');
  const end = lobby.indexOf('if (action === "finish_misi_pulau")', start);
  assert.ok(start >= 0 && end > start);
  const handler = lobby.slice(start, end);
  assert.match(handler, /\.update\(\{ status: "starting", started_at: startedAt, active_match_id: matchId/);
  const rollback = handler.match(/\.update\(\{ status: "waiting", started_at: null, active_match_id: null[\s\S]*?\.eq\("status", "starting"\)[\s\S]*?;/);
  assert.ok(rollback, "failed broadcast must use a conditional rollback");
  assert.match(rollback[0], /\.eq\("active_match_id", matchId\)/);
  assert.match(rollback[0], /\.eq\("host_player_id", userId\)/);
});


test("Hub Game failed-start rollback is scoped to the exact match and original host", () => {
  const start = lobby.indexOf('if (action === "start_hub_game_room")');
  const end = lobby.indexOf('if (action === "start_misi_pulau")', start);
  assert.ok(start >= 0 && end > start);
  const handler = lobby.slice(start, end);
  assert.match(handler, /\.update\(\{ status: "starting", started_at: startedAt, active_match_id: matchId/);
  const rollback = handler.match(/\.update\(\{ status: "waiting", started_at: null, active_match_id: null[\s\S]*?\.eq\("status", "starting"\)[\s\S]*?;/);
  assert.ok(rollback, "failed broadcast must use a conditional rollback");
  assert.match(rollback[0], /\.eq\("active_match_id", matchId\)/);
  assert.match(rollback[0], /\.eq\("host_player_id", userId\)/);
});


test("Circuit room activation never reports success when the conditional status update changes no row", () => {
  const start = racingGame.indexOf('if(body.action==="activate_room")');
  const end = racingGame.indexOf('if(body.action==="start_room")', start);
  assert.ok(start >= 0 && end > start, "activate_room handler remains bounded before start_room");
  const handler = racingGame.slice(start, end);
  assert.match(handler, /\.eq\("status","starting"\)\.select\("id"\)\.maybeSingle\(\)/);
  const updateErrorCheck = handler.indexOf('if(updateError)return reply({error:"Status balapan belum dapat diperbarui."},500);');
  const noRowCheck = handler.indexOf('if(!updated)return reply({error:"Room sudah berubah atau balapan telah selesai. Kembali ke Lounge."},409);');
  const successReply = handler.indexOf('return reply({activated:true});', noRowCheck);
  assert.ok(updateErrorCheck >= 0 && noRowCheck > updateErrorCheck && successReply > noRowCheck,
    "only a successful row update may return activated:true");
});


test("Circuit activation requires the caller's own room attempt to remain active, including idempotent retries", () => {
  const start = racingGame.indexOf('if(body.action==="activate_room")');
  const end = racingGame.indexOf('if(body.action==="start_room")', start);
  assert.ok(start >= 0 && end > start);
  const handler = racingGame.slice(start, end);
  const membershipCheck = handler.indexOf('if(memberError||!member)return reply({error:"Kamu bukan anggota room ini."},403);');
  const attemptLookup = handler.indexOf('from("racing_attempts")');
  const activeGuard = handler.indexOf('if(!ownAttempt||ownAttempt.status!=="active")');
  const alreadyRacing = handler.indexOf('if(room.status==="racing")return reply({activated:true});');
  const conditionalActivation = handler.indexOf('.eq("status","starting").select("id").maybeSingle()');
  assert.ok(membershipCheck >= 0 && attemptLookup > membershipCheck);
  assert.match(handler, /\.select\("status"\)\.eq\("room_id",roomId\)\.eq\("player_id",userData\.user\.id\)\.eq\("attempt_type","race"\)\.maybeSingle\(\)/);
  assert.ok(activeGuard > attemptLookup && alreadyRacing > activeGuard && conditionalActivation > activeGuard,
    "attempt state must be checked before both idempotent success and starting-to-racing update");
  assert.match(handler, /if\(ownAttemptError\)return reply\(\{error:"Status attempt balapan belum dapat diperiksa\."\},500\)/);
  assert.match(handler, /if\(!ownAttempt\|\|ownAttempt\.status!=="active"\)return reply\(\{error:"Attempt balapan sudah selesai\. Kembali ke Lounge\."\},409\)/);
});


test("concurrent finish/fail and room leave keep attempt transitions atomic and idempotent", () => {
  const complete = sqlFunction(completionSql, "complete_racing_attempt");
  const leave = sqlFunction(safeExitSql, "leave_racing_room");

  assert.match(complete, /where id\s*=\s*p_attempt_id and player_id\s*=\s*p_player_id for update/i);
  assert.match(complete, /target\.status\s*<>\s*'active'/i);
  assert.match(complete, /target\.current_round\s*<>\s*p_expected_round/i);
  assert.match(complete, /status\s*=\s*'completed'/i);
  assert.match(complete, /on conflict\s*\(reference_key\) do nothing/i);
  assert.doesNotMatch(complete, /racing_rooms[\s\S]*?for update/i,
    "completion must not acquire a room row lock after locking the attempt");

  const roomLock = leave.indexOf("from public.racing_rooms");
  const attemptTransition = leave.indexOf("update public.racing_attempts");
  const membershipRemoval = leave.indexOf("delete from public.racing_room_players");
  assert.ok(roomLock >= 0 && leave.indexOf("for update", roomLock) > roomLock);
  assert.ok(attemptTransition > roomLock && membershipRemoval > attemptTransition,
    "leave serializes on the room, closes active attempts, then removes membership");
  assert.match(leave, /and status\s*=\s*'active'/i);
  assert.match(leave, /not exists\s*\([\s\S]*?attempt_type = 'race' and status = 'active'/i);
  assert.match(leave, /where id = p_room_id and status in\s*\('starting',\s*'racing'\)/i);
});

test("room status reconciliation is conditional, terminal-only, and reports database failures", () => {
  const start = racingGame.indexOf("async function syncRoomRaceStatus");
  const end = racingGame.indexOf("\nDeno.serve", start);
  assert.ok(start >= 0 && end > start);
  const sync = racingGame.slice(start, end);
  assert.match(sync, /if\(roomError\)throw new Error\("room_status_lookup_failed"\)/);
  assert.match(sync, /if\(updateError\)throw new Error\("room_start_sync_failed"\)/);
  assert.match(sync, /if\(attemptError\)throw new Error\("room_attempt_lookup_failed"\)/);
  assert.match(sync, /attempts\?\.length>=2&&attempts\.every\(\(item:\{status:string\}\)=>\["completed","failed"\]\.includes\(item\.status\)\)/);
  assert.match(sync, /\.eq\("id",roomId\)\.in\("status",\["starting","racing"\]\)/);
  assert.match(sync, /if\(finishError\)throw new Error\("room_finish_sync_failed"\)/);
});


test("expired-room cleanup deletes only expired waiting rooms and never active room states", () => {
  const start = lobby.indexOf("async function cleanupExpiredRooms");
  const end = lobby.indexOf("\n// Best-effort per Edge Function instance", start);
  assert.ok(start >= 0 && end > start, "cleanup helper remains isolated");
  const cleanup = lobby.slice(start, end);
  assert.match(cleanup, /from\("racing_rooms"\)\.delete\(\)/);
  assert.match(cleanup, /\.eq\("status", "waiting"\)/);
  assert.match(cleanup, /\.lte\("expires_at", new Date\(\)\.toISOString\(\)\)/);
  assert.doesNotMatch(cleanup, /\.in\("status"|\.eq\("status", "(starting|racing|finished)"/);
  assert.match(lobby, /if \(\["create", "current"\]\.includes\(String\(action\)\)\) await cleanupExpiredRooms\(admin\)/);
});

test("room join and atomic race start serialize against expiry deletion on the room row", () => {
  const membership = read("../supabase/migrations/20261222035508_prevent_multiple_racing_room_memberships.sql");
  const join = sqlFunction(membership, "join_racing_room");
  const start = sqlFunction(optionalReadySql, "start_racing_room");
  const joinLock = join.indexOf("from public.racing_rooms where id = p_room_id for update");
  const joinExpiry = join.indexOf("target_room.expires_at <= now()");
  const startLock = start.indexOf("from public.racing_rooms");
  const startExpiry = start.indexOf("target_room.expires_at <= now()");
  assert.ok(joinLock >= 0 && joinExpiry > joinLock, "join locks the room before checking expiry and inserting membership");
  assert.match(join, /target_room\.status <> 'waiting'/i);
  assert.ok(startLock >= 0 && start.indexOf("for update", startLock) > startLock);
  assert.ok(startExpiry > startLock, "start locks the room before expiry/status checks and race creation");
  assert.match(start, /perform 1[\s\S]*?from public\.racing_room_players[\s\S]*?for update/i);
});

test("expiry deletion preserves attempt history by detaching room context and cascades only room memberships", () => {
  const attemptContext = read("../supabase/migrations/20261223023000_add_room_context_to_racing_attempts.sql");
  const roomSchema = read("../supabase/migrations/20261222005827_create_racing_rooms_and_lobby_membership.sql");
  assert.match(attemptContext, /room_id uuid references public\.racing_rooms\(id\) on delete set null/i);
  assert.match(roomSchema, /room_id uuid not null references public\.racing_rooms\(id\) on delete cascade/i);
});
