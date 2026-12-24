import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const read=p=>readFileSync(fileURLToPath(new URL(p,import.meta.url)),"utf8");
const world=read("../app/games/misi-pulau/world.tsx"),room=read("../app/games/misi-pulau/client.tsx"),solo=read("../app/games/misi-pulau/solo-client.tsx"),view=read("../app/games/misi-pulau/game-view.tsx"),sql=read("../supabase/migrations/20261224094247_misi_pulau_free_roam_records.sql");

test("Misi Pulau uses continuous Lounge-style held-key movement and animated avatar limbs",()=>{
 assert.match(world,/held\.add\(key\)/);assert.match(world,/held\.delete\(key\)/);
 assert.match(world,/local\.position\.x\s*\+=|const nx=local\.position\.x/);
 assert.match(world,/userData\.arms/);assert.match(world,/userData\.legs/);
 assert.match(world,/camera\.position\.lerp/);assert.match(world,/camera\.lookAt/);
 assert.doesNotMatch(world,/onMove|turnIndex|worldPoint/);
});

test("mobile D-pad supports press-and-hold, pointer capture, and cancellation",()=>{
 assert.match(world,/misi-pulau-touch-pad/);assert.match(world,/pointerdown/);assert.match(world,/pointerup/);assert.match(world,/pointercancel/);assert.match(world,/setPointerCapture/);
});

test("world is expanded and displays question stations, an exit, and room roster support",()=>{
 assert.match(world,/buildStations/);assert.match(world,/remoteRef\.current/);assert.match(world,/exitRing/);assert.match(world,/onCheckpoint/);assert.match(world,/onFinish/);
 assert.doesNotMatch(room,/event:"player_move"/);assert.match(room,/event:"player_finished"/);
 assert.doesNotMatch(room,/turn_action|state_sync|turnIndex|pendingActionRef/);
});

test("movement stays local and UI snapshots are coarse to protect Realtime quotas",()=>{\n assert.match(world,/t\\*1000-lastLocalSync>1000/);assert.doesNotMatch(room,/channel\\.send\\(\\{type:"broadcast",event:"player_move"/);assert.match(room,/channel\\.send\\(\\{type:"broadcast",event:"player_finished"/);\n});\n\ntest("solo checkpoints are saved every five correct answers, not on movement or every question",()=>{\n assert.match(solo,/completedQuestionIds\\.length%5===0/);assert.doesNotMatch(solo,/completedQuestionIds\\.length%3===0/);\n});\n\ntest("solo and room use the same shared free-roam HUD with twenty-question progress and timer",()=>{
 assert.match(solo,/MisiPulauGameView/);assert.match(room,/MisiPulauGameView/);
 assert.match(view,/run\.questions\.length/);assert.match(view,/run\.startedAt/);assert.match(view,/misi-pulau-minimap-large/);
 assert.match(view,/not harus masuk 7 besar|tidak harus masuk 7 besar/i);
});

test("every completed run records its speed and contributes points independently of top-list rank",()=>{
 assert.match(solo,/record_misi_pulau_result/);assert.match(room,/record_misi_pulau_result/);
 assert.match(sql,/create table if not exists public\.misi_pulau_records/);
 assert.match(sql,/unique \(player_id, run_id\)/);
 assert.match(sql,/player_point_events/);
 assert.match(sql,/event = 'player_move'/);assert.match(sql,/event = 'player_finished'/);
 assert.match(sql,/create or replace function public\.save_misi_pulau_checkpoint/);
});
