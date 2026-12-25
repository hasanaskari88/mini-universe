import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {activateMissionQuestion,advanceMissionActivity,answerMissionQuestion,calculateMissionScore,createMissionActivitySnapshot,createMissionRun,finishMissionRun,getActiveMissionActivity,getMissionCheckpointTrigger,getMissionWorldLayout,restoreMissionActivitySnapshot} from "../lib/games/misi-pulau-free-roam.mjs";

test("creates a deterministic expanded island and twenty math checkpoints",()=>{
 const a=createMissionRun("match-expanded","player-a",1700000000000),b=createMissionRun("match-expanded","player-b",1700000000000);
 assert.equal(a.questions.length,20);assert.deepEqual(a.questions,b.questions);
 assert.equal(a.mapRadius,30);assert.equal(getMissionWorldLayout("match-expanded").questions.length,20);
 assert.ok(Math.hypot(a.position.x,a.position.z)<=2);assert.notDeepEqual(a.position,b.position);
 assert.ok(a.questions.every(q=>Math.hypot(q.x,q.z)<30&&Number.isInteger(q.answer)&&q.answer>=1&&q.answer<=100));
 assert.equal(new Set(a.questions.map(q=>q.id)).size,20);assert.equal(new Set(a.questions.map(q=>q.expression)).size,20);
});

test("each player answers independently without a turn index or shared movement lock",()=>{
 const a=createMissionRun("room-run","player-a"),b=createMissionRun("room-run","player-b");
 assert.equal(a.playerId,"player-a");assert.equal(b.playerId,"player-b");
 assert.equal(a.activeQuestionId,null);assert.equal(b.activeQuestionId,null);
 const open=activateMissionQuestion(a,a.questions[0].id);assert.equal(open.ok,true);
 const wrong=answerMissionQuestion(open.run,(a.questions[0].answer+1)%101);
 assert.equal(wrong.ok,true);assert.equal(wrong.correct,false);assert.equal(wrong.run.wrongAnswers,1);
 assert.equal(b.completedQuestionIds.length,0);
 const right=answerMissionQuestion(wrong.run,a.questions[0].answer);
 assert.equal(right.correct,true);assert.deepEqual(right.run.completedQuestionIds,[a.questions[0].id]);
 assert.equal(activateMissionQuestion(right.run,a.questions[0].id).ok,false);
});

test("requires all twenty checkpoints before the exit can finish a run",()=>{
 let run=createMissionRun("complete-run","player-a",Date.now()-60000);
 assert.equal(finishMissionRun(run,60000).reason,"questions_incomplete");
 for(const q of run.questions){const opened=activateMissionQuestion(run,q.id);assert.equal(opened.ok,true);const answered=answerMissionQuestion(opened.run,q.answer);assert.equal(answered.correct,true);run=answered.run;const activity=getActiveMissionActivity(run);if(activity){for(const item of activity.items){const step=advanceMissionActivity(run,item.id);assert.equal(step.ok,true);run=step.run;}}}
 const result=finishMissionRun(run,60000);assert.equal(result.ok,true);assert.equal(result.run.status,"won");
 assert.equal(result.run.elapsedMs,60000);assert.equal(result.run.points,calculateMissionScore(60000,0));
});

test("speed and wrong-answer penalties are deterministic and bounded",()=>{
 assert.equal(calculateMissionScore(1000,0),400);
 assert.equal(calculateMissionScore(600000,0),280);
 assert.equal(calculateMissionScore(600000,20),180);
 assert.throws(()=>calculateMissionScore(-1),/parameter/);
 let complete=createMissionRun("bad-time","player-a");for(const q of complete.questions){const opened=activateMissionQuestion(complete,q.id);complete=answerMissionQuestion(opened.run,q.answer).run;const activity=getActiveMissionActivity(complete);if(activity){for(const item of activity.items)complete=advanceMissionActivity(complete,item.id).run;}}assert.equal(finishMissionRun(complete,0).reason,"invalid_elapsed_time");
});

test("treasure activity unlocks after five questions and requires all three pickups",()=>{
 let run=createMissionRun("treasure-run","player-a");
 for(const q of run.questions.slice(0,5)){const opened=activateMissionQuestion(run,q.id);assert.equal(opened.ok,true);run=answerMissionQuestion(opened.run,q.answer).run;}
 const activity=getActiveMissionActivity(run);assert.equal(activity.type,"treasure");assert.equal(activity.required,3);assert.equal(activity.progress,0);
 assert.equal(activateMissionQuestion(run,run.questions[5].id).ok,false);assert.equal(getMissionCheckpointTrigger(run,{x:0,z:0},null).questionId,null);
 const first=advanceMissionActivity(run,activity.items[0].id);assert.equal(first.ok,true);assert.equal(first.completed,false);
 assert.equal(advanceMissionActivity(first.run,activity.items[0].id).reason,"activity_item_already_collected");
 const second=advanceMissionActivity(first.run,activity.items[1].id);
 const third=advanceMissionActivity(second.run,activity.items[2].id);
 assert.equal(third.completed,true);assert.deepEqual(third.run.completedActivityStages,[0]);
 assert.equal(getActiveMissionActivity(third.run),null);
 assert.equal(activateMissionQuestion(third.run,third.run.questions[5].id).ok,true);
});

test("obstacle activity requires passing three gates in order before the next question group",()=>{
 let run=createMissionRun("obstacle-run","player-a");
 for(const q of run.questions.slice(0,10)){const opened=activateMissionQuestion(run,q.id);assert.equal(opened.ok,true);run=answerMissionQuestion(opened.run,q.answer).run;if(q.index===5){for(const item of getActiveMissionActivity(run).items){run=advanceMissionActivity(run,item.id).run;}}}
 const activity=getActiveMissionActivity(run);assert.equal(activity.type,"obstacle");assert.equal(activity.progress,0);
 assert.equal(advanceMissionActivity(run,activity.items[1].id).reason,"activity_gate_out_of_order");
 const one=advanceMissionActivity(run,activity.items[0].id);const two=advanceMissionActivity(one.run,activity.items[1].id);const three=advanceMissionActivity(two.run,activity.items[2].id);
 assert.equal(three.completed,true);assert.deepEqual(three.run.completedActivityStages,[0,1]);
 assert.equal(getActiveMissionActivity(three.run),null);
});

test("activity step IDs from another stage or invalid IDs cannot advance progress",()=>{
 let run=createMissionRun("activity-guard","player-a");
 for(const q of run.questions.slice(0,5)){run=answerMissionQuestion(activateMissionQuestion(run,q.id).run,q.answer).run;}
 const activity=getActiveMissionActivity(run);
 assert.equal(advanceMissionActivity(run,"unknown").reason,"invalid_activity_item");
 const first=advanceMissionActivity(run,activity.items[0].id);assert.equal(first.ok,true);
 assert.equal(advanceMissionActivity(first.run,activity.items[0].id).reason,"activity_item_already_collected");
});

test("third activity unlocks after fifteen questions and blocks the portal until collected",()=>{
 let run=createMissionRun("final-activity","player-a");
 for(let index=0;index<15;index++){
  const q=run.questions[index];run=answerMissionQuestion(activateMissionQuestion(run,q.id).run,q.answer).run;
  if(q.index===5||q.index===10){const activity=getActiveMissionActivity(run);for(const item of activity.items)run=advanceMissionActivity(run,item.id).run;}
 }
 const activity=getActiveMissionActivity(run);assert.equal(activity.stage,2);assert.equal(activity.type,"treasure");
 assert.equal(finishMissionRun(run,60000).reason,"questions_incomplete");
 for(const item of activity.items)run=advanceMissionActivity(run,item.id).run;
 assert.deepEqual(run.completedActivityStages,[0,1,2]);
 assert.equal(getActiveMissionActivity(run),null);
});

test("3D world, HUD, solo and room clients all use the same local activity flow",async()=>{
 const [world,view,solo,room]=await Promise.all([
  readFile(new URL("../app/games/misi-pulau/world.tsx",import.meta.url),"utf8"),
  readFile(new URL("../app/games/misi-pulau/game-view.tsx",import.meta.url),"utf8"),
  readFile(new URL("../app/games/misi-pulau/solo-client.tsx",import.meta.url),"utf8"),
  readFile(new URL("../app/games/misi-pulau/client.tsx",import.meta.url),"utf8"),
 ]);
 assert.match(world,/getActiveMissionActivity/);assert.match(world,/activityCallback\.current\(item\.id\)/);
 assert.match(world,/TorusGeometry\(\.9/);assert.match(world,/OctahedronGeometry\(\.38/);
 assert.match(view,/activity\.title/);assert.match(view,/onActivityStep=\{onActivityStep\}/);
 for(const source of [solo,room]){assert.match(source,/advanceMissionActivity\(current,itemId\)/);assert.match(source,/onActivityStep=\{onActivityStep\}/);}
 assert.match(solo,/const payload:Checkpoint=\{version:2,matchId:current\.matchId,position:current\.position,completedQuestionIds:current\.completedQuestionIds,wrongAnswers:current\.wrongAnswers,startedAt:current\.startedAt\}/);
 assert.match(room,/restoreMissionActivitySnapshot\(run,\{version:1,matchId,playerId,startedAt:saved\.startedAt!/);assert.match(room,/new Set\(saved\.completedQuestionIds\)/);assert.match(room,/saved\.elapsedMs!<=7200000/);
 assert.doesNotMatch(solo,/completedActivityStages:current\.completedActivityStages/);
});


function completeQuestions(run,count,completeFinalActivity=true){
 for(let index=0;index<count;index++){
  const q=run.questions[index];run=answerMissionQuestion(activateMissionQuestion(run,q.id).run,q.answer).run;
  const activity=getActiveMissionActivity(run);
  if(activity&&(index<count-1||completeFinalActivity))for(const item of activity.items)run=advanceMissionActivity(run,item.id).run;
 }
 return run;
}

test("solo snapshot restores partial treasure pickups after a reload without a server write",()=>{
 let run=completeQuestions(createMissionRun("solo-snapshot-treasure","player-a"),5,false);
 const activity=getActiveMissionActivity(run);
 const first=advanceMissionActivity(run,activity.items[0].id);assert.equal(first.ok,true);
 const snapshot=createMissionActivitySnapshot(first.run);
 const restoredBase=createMissionRun(run.matchId,run.playerId,run.startedAt);
 restoredBase.completedQuestionIds=[...first.run.completedQuestionIds];
 const restored=restoreMissionActivitySnapshot(restoredBase,snapshot);
 assert.equal(getActiveMissionActivity(restored).progress,1);
 assert.equal(restored.collectedActivityItems[0],activity.items[0].id);
});

test("solo snapshot preserves a completed activity and unlocks the next question after reload",()=>{
 let run=completeQuestions(createMissionRun("solo-snapshot-complete","player-a"),5);
 const snapshot=createMissionActivitySnapshot(run);
 const restoredBase=createMissionRun(run.matchId,run.playerId,run.startedAt);
 restoredBase.completedQuestionIds=[...run.completedQuestionIds];
 const restored=restoreMissionActivitySnapshot(restoredBase,snapshot);
 assert.equal(getActiveMissionActivity(restored),null);
 assert.deepEqual(restored.completedActivityStages,[0]);
 assert.equal(activateMissionQuestion(restored,restored.questions[5].id).ok,true);
});

test("solo snapshot restores sequential gate progress and later treasure progress",()=>{
 let run=completeQuestions(createMissionRun("solo-snapshot-gates","player-a"),10,false);
 const gate=getActiveMissionActivity(run);
 const first=advanceMissionActivity(run,gate.items[0].id);
 const snapshot=createMissionActivitySnapshot(first.run);
 const restoredBase=createMissionRun(run.matchId,run.playerId,run.startedAt);
 restoredBase.completedQuestionIds=[...run.completedQuestionIds];
 restoredBase.completedActivityStages=[0];
 const restored=restoreMissionActivitySnapshot(restoredBase,snapshot);
 assert.equal(getActiveMissionActivity(restored).progress,1);
 assert.equal(advanceMissionActivity(restored,gate.items[1].id).ok,true);
});

test("solo activity snapshots reject another run, duplicate items, impossible stages and invalid gate order",()=>{
 const run=completeQuestions(createMissionRun("solo-snapshot-guards","player-a"),5);
 const snapshot=createMissionActivitySnapshot(run);
 assert.equal(restoreMissionActivitySnapshot(run,{...snapshot,matchId:"another-run"}),run);
 assert.equal(restoreMissionActivitySnapshot(run,{...snapshot,collectedActivityItems:["activity-0-item-0","activity-0-item-0"]}),run);
 assert.equal(restoreMissionActivitySnapshot(run,{...snapshot,completedActivityStages:[1]}),run);
 assert.equal(restoreMissionActivitySnapshot(run,{...snapshot,activityGateProgress:1}),run);
});

test("solo client persists activity-only snapshots in sessionStorage, separate from Supabase checkpoint RPC",async()=>{
 const source=await readFile(new URL("../app/games/misi-pulau/solo-client.tsx",import.meta.url),"utf8");
 assert.match(source,/sessionStorage\.getItem\(activitySnapshotKey\.current\)/);
 assert.match(source,/sessionStorage\.setItem\(activitySnapshotKey\.current/);
 assert.match(source,/restoreMissionActivitySnapshot\(current,JSON\.parse\(raw\)\)/);
 assert.match(source,/createMissionActivitySnapshot\(result\.run\)/);
 assert.match(source,/save_misi_pulau_checkpoint/);
});

test("room activity restoration uses the same validated stage and pickup rules as solo",()=>{
 let run=completeQuestions(createMissionRun("room-snapshot-restore","player-a"),10,false);
 const gate=getActiveMissionActivity(run);
 run=advanceMissionActivity(run,gate.items[0].id).run;
 const snapshot=createMissionActivitySnapshot(run);
 const restoredBase=createMissionRun(run.matchId,run.playerId,run.startedAt);
 restoredBase.completedQuestionIds=[...run.completedQuestionIds];
 restoredBase.completedActivityStages=[0];
 const restored=restoreMissionActivitySnapshot(restoredBase,snapshot);
 assert.equal(getActiveMissionActivity(restored).progress,1);
 const invalid=restoreMissionActivitySnapshot(restoredBase,{...snapshot,completedActivityStages:[2]});
 assert.deepEqual(invalid.completedActivityStages,[0]);
 assert.equal(invalid.activityGateProgress,0);
});


test("answer handler cannot bypass a currently unlocked activity stage",()=>{
 let run=completeQuestions(createMissionRun("answer-activity-guard","player-a"),5,false);
 const activity=getActiveMissionActivity(run);
 assert.ok(activity);
 const forged={...run,activeQuestionId:run.questions[5].id};
 const result=answerMissionQuestion(forged,forged.questions[5].answer);
 assert.equal(result.ok,false);
 assert.equal(result.reason,"activity_incomplete");
 assert.deepEqual(result.run.completedQuestionIds,run.completedQuestionIds);
});

test("final portal rejects all twenty answers when any required activity stage is missing",()=>{
 let run=completeQuestions(createMissionRun("finish-activity-guard","player-a"),20,true);
 assert.deepEqual(run.completedActivityStages,[0,1,2]);
 for(const missingStage of [0,1,2]){
  const incomplete={...run,completedActivityStages:run.completedActivityStages.filter(stage=>stage!==missingStage)};
  const result=finishMissionRun(incomplete,60000);
  assert.equal(result.ok,false);
  assert.equal(result.reason,"activities_incomplete");
  assert.equal(result.run.status,"playing");
 }
 const finished=finishMissionRun(run,60000);
 assert.equal(finished.ok,true);
 assert.equal(finished.run.status,"won");
});

test("finish rejects an active activity even when all question IDs are present in a malformed restored run",()=>{
 const base=completeQuestions(createMissionRun("finish-corrupt-activity","player-a"),20,true);
 const malformed={...base,completedActivityStages:[0,1],activeQuestionId:null};
 const result=finishMissionRun(malformed,60000);
 assert.equal(result.ok,false);
 assert.equal(result.reason,"activities_incomplete");
});
