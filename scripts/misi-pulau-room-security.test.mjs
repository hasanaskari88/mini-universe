import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
const migration = read("../supabase/migrations/20261224080228_secure_misi_pulau_room_broadcasts.sql");
const freeRoam = read("../supabase/migrations/20261226043754_misi_pulau_room_broadcast_game_scope.sql");
const lobby = read("../supabase/functions/racing-lobby/index.ts");
test("room metadata remains read-only and scoped to authenticated room members",()=>{
 assert.ok(migration.includes("grant select on public.racing_rooms to authenticated"));
 assert.ok(migration.includes('create policy "room members can read own room metadata"'));
 assert.ok(migration.includes("rp.player_id = (select auth.uid())"));
});
test("unrestricted room-member broadcasts remain removed",()=>{
 assert.ok(migration.includes('drop policy if exists "room members can send room broadcasts"'));
 assert.ok(!migration.includes('create policy "room members can send room broadcasts"'));
});
test("Grisan Circuit retains scoped kart-position broadcasts",()=>{
 assert.ok(migration.includes("event = 'kart_position'"));
 assert.ok(migration.includes("payload ->> 'playerId' = (select auth.uid())::text"));
 assert.ok(migration.includes("and r.game_slug = 'grisan-circuit'"));
 assert.ok(migration.includes("and r.status in ('starting', 'racing')"));
});
test("Misi Pulau movement and finish broadcasts are member-authenticated",()=>{
 assert.ok(freeRoam.includes("event = 'player_move'"));
 assert.ok(freeRoam.includes("event = 'player_finished'"));
 assert.ok(freeRoam.includes("payload ->> 'playerId' = (select auth.uid())::text"));
 assert.ok(freeRoam.includes("r.game_slug = 'misi-pulau'"));
 assert.ok(freeRoam.includes("rp.player_id = (select auth.uid())"));
});
test("legacy snapshot broadcasts remain restricted during protocol transition",()=>{
 assert.ok(migration.includes("event = 'sync_request'"));
 assert.ok(migration.includes("event = 'state_sync'"));
 assert.ok(migration.includes("payload ->> 'hostPlayerId' = (select auth.uid())::text"));
});
test("Misi Pulau room start accepts one player and caps at fifteen",()=>{
 const roomUi=read("../app/lounge/room.tsx"),client=read("../app/games/misi-pulau/client.tsx");
 assert.ok(lobby.includes("room.players.length < 1 || room.players.length > 15"));
 assert.ok(roomUi.includes("MULAI MISI (1–15 PEMAIN)"));
 assert.ok(client.includes("currentRoom.players.length<1||currentRoom.players.length>15"));
});
test("final result uses a unique per-player, per-run key",()=>{
 const result=read("../supabase/migrations/20261224030119_fix_universe_game_result_idempotency.sql");
 const points=read("../supabase/migrations/20261221003807_add_player_classes_and_points_history.sql");
 assert.ok(points.includes("reference_key text unique"));
 assert.ok(result.includes("on conflict(reference_key) do nothing"));
 assert.ok(result.includes("get diagnostics inserted_rows = row_count"));
 assert.ok(result.includes("'duplicate',inserted_rows=0"));
});
test("Misi Pulau room finish remains host-only and idempotent",()=>{
 const finish=lobby.slice(lobby.indexOf('if (action === "finish_misi_pulau")'),lobby.indexOf('if (action === "chat")'));
 assert.ok(finish.includes("room.hostPlayerId !== userId"));
 assert.ok(finish.includes('if (room.status === "finished") return reply({ finished: true, duplicate: true })'));
 assert.ok(finish.includes('.eq("status", "starting").eq("host_player_id", userId).select("id").maybeSingle()'));
 assert.ok(finish.includes('.update({ status: "finished"'));
});


test("Misi Pulau finished roster reconciles from authenticated room presence",()=>{
 const client=read("../app/games/misi-pulau/client.tsx");
 const presence=read("../supabase/migrations/20261224011039_add_room_presence_tracking_policy.sql");
 assert.ok(client.includes('channel.on("presence",{event:"sync"}'));
 assert.ok(client.includes("getFinishedRoomPlayerIds(presence,currentRoom.players.map(p=>p.playerId))"));
 assert.ok(client.includes('channelRef.current?.track({playerId,finished:true})'));
 assert.ok(client.includes('channel.track({playerId:userId,finished:runRef.current?.status==="won"})'));
 assert.ok(presence.includes("realtime.messages.extension = 'presence'"));
 assert.ok(presence.includes("rp.player_id = (SELECT auth.uid())"));
});


test("temporary room-close failure keeps victory screen usable and offers one manual retry",()=>{
 const client=read("../app/games/misi-pulau/client.tsx");
 assert.ok(client.includes("const [finishRoomError,setFinishRoomError]=useState(\"\")"));
 assert.ok(client.includes("setFinishRoomError(data?.error||error?.message||\"Room belum dapat ditutup. Coba lagi.\")"));
 assert.ok(client.includes("onClick={()=>void finishRoom()}>COBA TUTUP ROOM LAGI</button>"));
 assert.ok(!client.includes("setError(data?.error||error?.message||\"Status room belum dapat ditutup.\")"));
 assert.ok(client.includes("setRoom(current=>current?{...current,status:\"finished\"}:current)"));
});
