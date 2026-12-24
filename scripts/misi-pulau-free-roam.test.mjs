import test from "node:test";
import assert from "node:assert/strict";
import {activateMissionQuestion,answerMissionQuestion,calculateMissionScore,createMissionRun,finishMissionRun,getMissionWorldLayout} from "../lib/games/misi-pulau-free-roam.mjs";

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
 for(const q of run.questions){const opened=activateMissionQuestion(run,q.id);assert.equal(opened.ok,true);const answered=answerMissionQuestion(opened.run,q.answer);assert.equal(answered.correct,true);run=answered.run;}
 const result=finishMissionRun(run,60000);assert.equal(result.ok,true);assert.equal(result.run.status,"won");
 assert.equal(result.run.elapsedMs,60000);assert.equal(result.run.points,calculateMissionScore(60000,0));
});

test("speed and wrong-answer penalties are deterministic and bounded",()=>{
 assert.equal(calculateMissionScore(1000,0),400);
 assert.equal(calculateMissionScore(600000,0),280);
 assert.equal(calculateMissionScore(600000,20),180);
 assert.throws(()=>calculateMissionScore(-1),/parameter/);
 let complete=createMissionRun("bad-time","player-a");for(const q of complete.questions){const opened=activateMissionQuestion(complete,q.id);complete=answerMissionQuestion(opened.run,q.answer).run;}assert.equal(finishMissionRun(complete,0).reason,"invalid_elapsed_time");
});
