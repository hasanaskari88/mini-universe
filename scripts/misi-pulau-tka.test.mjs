import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {normalizeTkaMissionQuestion,selectTkaMissionQuestionPack,toPublicTkaMissionQuestion} from "../supabase/functions/universe-games/misi-pulau-tka.mjs";
import {applyTkaMissionQuestionPack,answerMissionQuestion,createMissionRun,finishMissionRun} from "../lib/games/misi-pulau-free-roam.mjs";

const uuid=(n)=>"00000000-0000-4000-8000-"+String(n).padStart(12,"0");
const question=(n,extra={})=>({id:uuid(n),question_type:"multiple_choice",question_text:"Pertanyaan "+n,options:[{key:"A",text:"Pilihan A"},{key:"B",text:"Pilihan B"},{key:"C",text:"Pilihan C"},{key:"D",text:"Pilihan D"}],correct_option:"B",explanation:"Pembahasan "+n,...extra});

test("normalizer accepts only bounded multiple-choice questions with a matching private key",()=>{
 const valid=normalizeTkaMissionQuestion(question(1));assert.equal(valid.id,uuid(1));assert.equal(valid.options.length,4);assert.equal(valid.answerKey,"B");
 assert.equal(normalizeTkaMissionQuestion(question(2,{question_type:"essay"})),null);
 assert.equal(normalizeTkaMissionQuestion(question(3,{id:"not-a-uuid"})),null);
 assert.equal(normalizeTkaMissionQuestion(question(4,{correct_option:"Z"})),null);
 assert.equal(normalizeTkaMissionQuestion(question(5,{options:[{key:"A",text:"A"},{key:"A",text:"Duplikat"}]})),null);
 assert.equal(normalizeTkaMissionQuestion(question(6,{question_text:" ".repeat(10)})),null);
});

test("pack order is deterministic, capped at twenty, and invalid rows are skipped",()=>{
 const rows=Array.from({length:30},(_,i)=>question(i+1));rows.push(question(40,{question_type:"essay"}));
 const a=selectTkaMissionQuestionPack(rows,uuid(99)),b=selectTkaMissionQuestionPack(rows,uuid(99));
 assert.equal(a.length,20);assert.deepEqual(a,b);assert.equal(new Set(a.map(x=>x.id)).size,20);
 assert.notDeepEqual(selectTkaMissionQuestionPack(rows,uuid(100)).map(x=>x.id),a.map(x=>x.id));
});

test("learning payload includes only the needed public question, key index, and explanation",()=>{
 const normalized=normalizeTkaMissionQuestion(question(1));const visible=toPublicTkaMissionQuestion(normalized);
 assert.deepEqual(visible,{sourceQuestionId:uuid(1),question:"Pertanyaan 1",options:["Pilihan A","Pilihan B","Pilihan C","Pilihan D"],answerIndex:1,explanation:"Pembahasan 1"});
 assert.equal("answerKey" in visible,false);assert.equal("correct_option" in visible,false);
});

test("TKA pack validates key index and explanation before attaching",()=>{
 const base=createMissionRun(uuid(70),"player-a",1700000000000);
 const pack=[question(1),question(2)].map(q=>toPublicTkaMissionQuestion(normalizeTkaMissionQuestion(q)));
 const run=applyTkaMissionQuestionPack(base,uuid(90),pack);
 assert.equal(run.questions.length,20);assert.equal(run.questions[0].source,"tka");assert.equal(run.questions[0].sourceQuestionId,uuid(1));
 assert.deepEqual(run.questions[0].options,["Pilihan A","Pilihan B","Pilihan C","Pilihan D"]);
 assert.equal(run.questions[0].answerIndex,1);assert.equal(run.questions[0].explanation,"Pembahasan 1");
 assert.equal(run.questions[2].source,undefined);assert.equal(run.questionPackageId,uuid(90));
 assert.equal(applyTkaMissionQuestionPack(base,uuid(90),[{...pack[0],answerIndex:9}]),base);
 assert.equal(applyTkaMissionQuestionPack(base,uuid(90),[{...pack[0],explanation:undefined}]),base);
});

test("TKA answers are checked locally, wrong attempts remain retryable, and explanations are returned",()=>{
 const base=createMissionRun(uuid(71),"player-a",1700000000000);
 const pack=[toPublicTkaMissionQuestion(normalizeTkaMissionQuestion(question(1)))];
 const run=applyTkaMissionQuestionPack(base,uuid(91),pack);
 const opened={...run,activeQuestionId:run.questions[0].id};
 const wrong=answerMissionQuestion(opened,0);assert.equal(wrong.correct,false);assert.equal(wrong.run.wrongAnswers,1);
 assert.equal(wrong.explanation,"Pembahasan 1");assert.equal(wrong.correctOptionIndex,1);
 const right=answerMissionQuestion(wrong.run,1);assert.equal(right.correct,true);assert.equal(right.explanation,"Pembahasan 1");
 assert.deepEqual(right.run.completedQuestionIds,[run.questions[0].id]);
 assert.equal(finishMissionRun(right.run,1000).reason,"questions_incomplete");
});

test("question-pack endpoint includes learning keys and has no per-answer Edge Function action",async()=>{
 const source=await readFile(new URL("../supabase/functions/universe-games/index.ts",import.meta.url),"utf8");
 const adapter=await readFile(new URL("../supabase/functions/universe-games/misi-pulau-tka.mjs",import.meta.url),"utf8");
 assert.match(source,/action === "misi-pulau-question-pack"/);
 assert.match(source,/\.eq\("game_id", "misi-pulau"\)/);
 assert.doesNotMatch(source,/misi-pulau-answer/);
 assert.match(adapter,/answerIndex:question\.options\.findIndex/);
 assert.match(adapter,/explanation:question\.explanation/);
 assert.doesNotMatch(source,/checkTkaMissionAnswer/);
});

test("admin can assign a TKA package specifically to Misi Pulau",async()=>{
 const ui=await readFile(new URL("../app/admin/questions/question-bank.tsx",import.meta.url),"utf8");
 assert.match(ui,/\{id:"misi-pulau",title:"Misi Pulau"\}/);
 assert.match(ui,/Didukung saat ini: pilihan ganda/);
});

test("solo and room clients load a pack once and never invoke Edge Function per answer",async()=>{
 const [solo,room,view]=await Promise.all([
  readFile(new URL("../app/games/misi-pulau/solo-client.tsx",import.meta.url),"utf8"),
  readFile(new URL("../app/games/misi-pulau/client.tsx",import.meta.url),"utf8"),
  readFile(new URL("../app/games/misi-pulau/game-view.tsx",import.meta.url),"utf8"),
 ]);
 for(const source of [solo,room]){
  assert.match(source,/misi-pulau-question-pack/);
  assert.doesNotMatch(source,/misi-pulau-answer/);
  assert.match(source,/applyTkaMissionQuestionPack/);
  assert.match(source,/answerMissionQuestion\(current,value\)/);
  assert.match(source,/Kunci:/);
 }
 assert.match(view,/active\.options\?\.length/);
 assert.match(view,/onAnswer\(index\)/);
});
