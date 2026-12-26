import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {CAMERA_FOLLOW_CONFIG,stepCameraFollow} from "../lib/games/misi-pulau-camera.mjs";
import {cameraRelativeMovement,cameraViewYaw,resumeStartedAt} from "../lib/games/misi-pulau-controls.mjs";
import {getMissionCheckpointTrigger,getMissionExitBearing,calculateMissionScore,createMissionRun,activateMissionQuestion,answerMissionQuestion} from "../lib/games/misi-pulau-free-roam.mjs";
const read=p=>readFileSync(fileURLToPath(new URL(p,import.meta.url)),"utf8");
const world=read("../app/games/misi-pulau/world.tsx"),room=read("../app/games/misi-pulau/client.tsx"),solo=read("../app/games/misi-pulau/solo-client.tsx"),view=read("../app/games/misi-pulau/game-view.tsx"),sql=read("../supabase/migrations/20261224094247_misi_pulau_free_roam_records.sql"),roomPolicy=read("../supabase/migrations/20261224120500_misi_pulau_room_broadcast_game_scope.sql");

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

test("movement stays local and UI snapshots are coarse to protect Realtime quotas",()=>{
 assert.match(world,/t\*1000-lastLocalSync>1000/);assert.doesNotMatch(room,/channel\.send\(\{type:"broadcast",event:"player_move"/);assert.match(room,/channel\.send\(\{type:"broadcast",event:"player_finished"/);
});

test("solo checkpoints are saved every five correct answers, not on movement or every question",()=>{
 assert.match(solo,/completedQuestionIds\.length%5===0/);assert.doesNotMatch(solo,/completedQuestionIds\.length%3===0/);
});

test("solo and room use the same shared free-roam HUD with twenty-question progress and timer",()=>{
 assert.match(solo,/MisiPulauGameView/);assert.match(room,/MisiPulauGameView/);
 assert.match(view,/run\.questions\.length/);assert.match(view,/run\.startedAt/);assert.match(view,/misi-pulau-minimap-large/);
 assert.match(view,/not harus masuk 7 besar|tidak harus masuk 7 besar/i);
});

test("every completed run records its speed and contributes points independently of top-list rank",()=>{
 assert.match(solo,/record_misi_pulau_result/);assert.match(room,/record_misi_pulau_result/);
 assert.match(sql,/create table if not exists public\.misi_pulau_records/);
 assert.match(sql,/unique \(player_id, run_id\)/);
 assert.match(sql,/player_point_events/);
 assert.match(roomPolicy,/event = 'player_move'/);assert.match(roomPolicy,/event = 'player_finished'/);
 assert.match(sql,/create or replace function public\.save_misi_pulau_checkpoint/);
});

test("camera keeps the configured 3.5-unit dead zone before following the avatar",()=>{
 const state={x:0,z:0,yaw:0};
 const inside=stepCameraFollow(state,{x:1.8,z:0,yaw:0},1/60);
 assert.equal(inside.x,0);assert.equal(inside.z,0);
 assert.equal(CAMERA_FOLLOW_CONFIG.deadZone,3.5);
});
test("camera waits for a wider 3.5-unit dead zone before following",()=>{
 const state={x:0,z:0,yaw:0};
 const before=stepCameraFollow(state,{x:3.4,z:0,yaw:0},1/60);
 assert.deepEqual(before,state);
 assert.equal(CAMERA_FOLLOW_CONFIG.deadZone,3.5);
});
test("camera follows excess distance smoothly and never exceeds its speed cap",()=>{
 const state={x:0,z:0,yaw:0};
 const next=stepCameraFollow(state,{x:8,z:0,yaw:0},1/60);
 const moved=Math.hypot(next.x-state.x,next.z-state.z);
 assert.ok(moved>0);assert.ok(moved<=CAMERA_FOLLOW_CONFIG.maxFollowSpeed/60+1e-9);
 assert.ok(Math.hypot(8-next.x,0)>=CAMERA_FOLLOW_CONFIG.deadZone-1e-9);
});
test("camera yaw takes the shortest route and is angular-speed limited",()=>{
 const state={x:0,z:0,yaw:Math.PI-0.02};
 const next=stepCameraFollow(state,{x:0,z:0,yaw:-Math.PI+0.02},1/60);
 const delta=Math.atan2(Math.sin(next.yaw-state.yaw),Math.cos(next.yaw-state.yaw));
 assert.ok(delta>0);assert.ok(Math.abs(delta)<=CAMERA_FOLLOW_CONFIG.maxRotationSpeed/60+1e-9);
});
test("camera follow is frame-rate bounded and ignores invalid negative delta time",()=>{
 const state={x:0,z:0,yaw:0};
 const noTime=stepCameraFollow(state,{x:10,z:0,yaw:1},-1);
 assert.deepEqual(noTime,state);
 const largeFrame=stepCameraFollow(state,{x:10,z:0,yaw:1},1);
 const cappedFrame=stepCameraFollow(state,{x:10,z:0,yaw:1},0.05);
 assert.deepEqual(largeFrame,cappedFrame);
});
test("3D camera uses the smoothed anchor and bounded yaw, not raw avatar position",()=>{
 assert.match(world,/stepCameraFollow\(cameraFollow/);
 assert.match(world,/cameraFollow\.x-forwardX\*8/);
 assert.match(world,/camera\.position\.lerp\(camTarget,Math\.min\(1,dt\*2\.8\)\)/);
});

test("WASD movement is camera-relative and cardinal directions remain stable",()=>{
 const forward=cameraRelativeMovement({x:0,y:-1},0);
 const right=cameraRelativeMovement({x:1,y:0},0);
 assert.ok(Math.abs(forward.x)<1e-9);assert.ok(Math.abs(forward.z-1)<1e-9);
 assert.ok(Math.abs(right.x+1)<1e-9);assert.ok(Math.abs(right.z)<1e-9);
 const turnedForward=cameraRelativeMovement({x:0,y:-1},Math.PI/2);
 const turnedRight=cameraRelativeMovement({x:1,y:0},Math.PI/2);
 assert.ok(Math.abs(turnedForward.x-1)<1e-9);assert.ok(Math.abs(turnedForward.z)<1e-9);
 assert.ok(Math.abs(turnedRight.x)<1e-9);assert.ok(Math.abs(turnedRight.z-1)<1e-9);
 assert.deepEqual(cameraRelativeMovement({x:0,y:0},0),{x:0,z:0});
});
test("pause/resume preserves elapsed time by shifting the run start timestamp",()=>{
 assert.equal(resumeStartedAt(12500,50000),37500);
 assert.throws(()=>resumeStartedAt(-1,50000),/Invalid pause timing/);
 assert.match(solo,/onPauseSave/);assert.match(room,/onPauseSave/);
 assert.match(view,/PERMAINAN DIJEDA/);assert.match(view,/startMissionMusic/);assert.match(view,/playMissionSound/);
 assert.match(solo,/checkpoint\(pausedRun\)/);
 assert.match(room,/sessionStorage\.setItem\("misi-pulau-room:/);
});
test("audio is generated locally and does not call Supabase or remote media",()=>{
 const audio=read("../lib/games/misi-pulau-audio.mjs");
 assert.match(audio,/AudioContext/);assert.match(audio,/setInterval/);
 assert.doesNotMatch(audio,/fetch\(|supabase|https?:\/\//i);
});

test("camera follow heading is independent from avatar yaw and movement reads the actual view",()=>{
 assert.match(world,/stepCameraFollow\(cameraFollow,\{x:local\.position\.x,z:local\.position\.z,yaw:cameraFollow\.yaw\},dt\)/);
 assert.match(world,/camera\.getWorldDirection\(viewDirection\)/);
 assert.match(world,/cameraRelativeMovement\(\{x:mx,y:mz\},cameraViewYaw\(viewDirection\)\)/);
});

test("movement uses the actual camera view yaw and never reads avatar yaw",()=>{
 const forward=cameraRelativeMovement({x:0,y:-1},cameraViewYaw({x:0.6,y:0.8,z:0.8}));
 assert.ok(Math.abs(forward.x-0.6)<1e-9);
 assert.ok(Math.abs(forward.z-0.8)<1e-9);
 const right=cameraRelativeMovement({x:1,y:0},cameraViewYaw({x:0,y:0,z:1}));
 assert.equal(right.x,-1);assert.ok(Math.abs(right.z)<1e-9);
 assert.match(world,/camera\.getWorldDirection\(viewDirection\);const direction=cameraRelativeMovement/);
 assert.ok(Math.abs(cameraRelativeMovement({x:-1,y:0},0).x-1)<1e-9);
 assert.ok(Math.abs(cameraRelativeMovement({x:1,y:0},0).x+1)<1e-9);
 assert.doesNotMatch(world,/cameraRelativeMovement\(\{x:mx,y:mz\},local\.rotation\.y\)/);
});
test("camera follow continues while movement is disabled by pause or question panel",()=>{
 const follow=world.indexOf("const nextCamera=stepCameraFollow");
 const remote=world.indexOf("for(const item of remotes.values())");
 const gate=world.indexOf("if(!disabledRef.current)");
 assert.ok(follow>gate);
 assert.ok(follow<remote);
 assert.match(world,/camera\.lookAt\(look\.set\(cameraFollow\.x/);
});
test("checkpoint trigger re-arms after a correct answer and can open the next station",()=>{
 let run=createMissionRun("checkpoint-trigger","solo",1700000000000);
 const first=run.questions[0];
 assert.deepEqual(getMissionCheckpointTrigger(run,{x:first.x,z:first.z},null),{questionId:first.id,resetTriggered:false});
 run=activateMissionQuestion(run,first.id).run;
 assert.deepEqual(getMissionCheckpointTrigger(run,{x:first.x,z:first.z},first.id),{questionId:null,resetTriggered:false});
 run=answerMissionQuestion(run,first.answer).run;
 assert.deepEqual(getMissionCheckpointTrigger(run,{x:first.x,z:first.z},first.id),{questionId:null,resetTriggered:true});
 const second=run.questions[1];
 assert.deepEqual(getMissionCheckpointTrigger(run,{x:second.x,z:second.z},null),{questionId:second.id,resetTriggered:false});
});
test("checkpoint trigger does not retrigger on wrong answer or completed station",()=>{
 let run=createMissionRun("checkpoint-retry","solo",1700000000000);
 const first=run.questions[0];
 run=activateMissionQuestion(run,first.id).run;
 const wrong=answerMissionQuestion(run,(first.answer+1)%101).run;
 assert.deepEqual(getMissionCheckpointTrigger(wrong,{x:first.x,z:first.z},first.id),{questionId:null,resetTriggered:false});
 run=answerMissionQuestion(wrong,first.answer).run;
 assert.equal(getMissionCheckpointTrigger(run,{x:first.x,z:first.z},first.id).resetTriggered,true);
 assert.equal(getMissionCheckpointTrigger(run,{x:first.x,z:first.z},null).questionId,null);
});


test("manual camera buttons rotate in 45-degree steps, reset, and ease without changing avatar movement",()=>{
 assert.match(world,/cameraOrbitTarget\.current-Math\.PI\/4/);
 assert.match(world,/cameraOrbitTarget\.current\+Math\.PI\/4/);
 assert.match(world,/cameraOrbitTarget\.current=0/);
 assert.match(world,/cameraOrbit\+=clamp\(orbitDelta,-2\.2\*dt,2\.2\*dt\)/);
 assert.match(world,/const viewYaw=cameraFollow\.yaw\+cameraOrbit/);
 assert.match(world,/Putar kamera ke kiri/);assert.match(world,/Putar kamera ke kanan/);
});


test("provisional HUD score uses the exact final scoring formula without persistence",()=>{
 assert.equal(calculateMissionScore(0,0),400);
 assert.equal(calculateMissionScore(10000,2),388);
 assert.equal(calculateMissionScore(2000000,100),0);
 assert.match(view,/calculateMissionScore\(elapsed,run\.wrongAnswers\)/);
 assert.match(view,/POIN SEMENTARA/);assert.match(view,/Jika selesai sekarang/);
 assert.doesNotMatch(view,/supabase|\.rpc\(/i);
});

test("exit guide appears only after every question and points camera toward the actual exit",()=>{
 assert.equal(getMissionExitBearing({x:0,z:0},0),0);
 const bearing=getMissionExitBearing({x:5,z:0},0);
 assert.ok(bearing<0);assert.ok(Math.abs(bearing-Math.atan2(-5,27))<1e-9);
 assert.equal(getMissionExitBearing({x:0,z:27},0),0);
 assert.throws(()=>getMissionExitBearing({x:NaN,z:0},0),/posisi arah gerbang/);
 assert.match(view,/allQuestionsComplete&&run\.status==="playing"/);
 assert.match(view,/TUNJUKKAN ARAH GERBANG/);
 assert.match(world,/getMissionExitBearing\(local\.position,cameraFollow\.yaw\)/);
 assert.match(world,/guideExitRef\.current!==lastGuideExitRequest/);
});
