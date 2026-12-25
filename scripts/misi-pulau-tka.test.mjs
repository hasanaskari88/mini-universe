import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {normalizeTkaMissionQuestion,selectTkaMissionQuestionPack,toPublicTkaMissionQuestion,checkTkaMissionAnswer} from "../supabase/functions/universe-games/misi-pulau-tka.mjs";
import {applyTkaMissionQuestionPack,answerMissionQuestion,createMissionRun,finishMissionRun} from "../lib/games/misi-pulau-free-roam.mjs";

const uuid=(n)=>"00000000-0000-4000-8000-"+String(n).padStart(12,"0");
const question=(n,extra={})=>({id:uuid(n),question_type:"multiple_choice",question_text:"Pertanyaan "+n,options:[{key:"A",text:"Pilihan A"},{key:"B",text:"Pilihan B"},{key:"C",text:"Pilihan C"},{key:"D",text:"Pilihan D"}],correct_option:"B",explanation:"Pembahasan",...extra});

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

test("client payload never contains the answer key or explanation",()=>{
 const normalized=normalizeTkaMissionQuestion(question(1));const visible=toPublicTkaMissionQuestion(normalized);
 assert.deepEqual(visible,{sourceQuestionId:uuid(1),question:"Pertanyaan 1",options:["Pilihan A","Pilihan B","Pilihan C","Pilihan D"]});
 assert.equal("answerKey" in visible,false);assert.equal("explanation" in visible,false);
});

test("server answer check validates index and compares private option key",()=>{
 const normalized=normalizeTkaMissionQuestion(question(1));
 assert.deepEqual(checkTkaMissionAnswer(normalized,1),{ok:true,isCorrect:true,explanation:"Pembahasan"});
 assert.equal(checkTkaMissionAnswer(normalized,0).isCorrect,false);
 assert.equal(checkTkaMissionAnswer(normalized,-1).ok,false);
 assert.equal(checkTkaMissionAnswer(normalized,4).ok,false);
});

test("TKA questions preserve the twenty checkpoint map and cannot be answered client-side",()=>{
 const base=createMissionRun(uuid(70),"player-a",1700000000000);
 const pack=[question(1),question(2)].map(q=>toPublicTkaMissionQuestion(normalizeTkaMissionQuestion(q)));
 const run=applyTkaMissionQuestionPack(base,uuid(90),pack);
 assert.equal(run.questions.length,20);assert.equal(run.questions[0].source,"tka");assert.equal(run.questions[0].sourceQuestionId,uuid(1));
 assert.deepEqual(run.questions[0].options,["Pilihan A","Pilihan B","Pilihan C","Pilihan D"]);
 assert.equal("answer" in run.questions[0],false);assert.equal(run.questions[2].source,undefined);assert.equal(run.questionPackageId,uuid(90));
 const opened={...run,activeQuestionId:run.questions[0].id};
 assert.equal(answerMissionQuestion(opened,1).reason,"server_validation_required");
 const wrong=answerMissionQuestion(opened,0,false);assert.equal(wrong.correct,false);assert.equal(wrong.run.wrongAnswers,1);
 const right=answerMissionQuestion(opened,1,true);assert.equal(right.correct,true);assert.deepEqual(right.run.completedQuestionIds,[run.questions[0].id]);
 assert.equal(finishMissionRun(right.run,1000).reason,"questions_incomplete");
});

test("server function binds answer checks to the admin-selected Misi Pulau package and never returns keys",async()=>{
 const source=await readFile(new URL("../supabase/functions/universe-games/index.ts",import.meta.url),"utf8");
 assert.match(source,/action === "misi-pulau-question-pack"/);
 assert.match(source,/\.eq\("game_id", "misi-pulau"\)/);
 assert.match(source,/action === "misi-pulau-answer"/);
 assert.match(source,/\.eq\("source_question_id", questionId\)/);
 assert.match(source,/return reply\(\{ isCorrect: result\.isCorrect \}\)/);
 assert.doesNotMatch(source,/return reply\(\{[^}]*answerKey/);
});

test("admin can assign a TKA package specifically to Misi Pulau",async()=>{
 const ui=await readFile(new URL("../app/admin/questions/question-bank.tsx",import.meta.url),"utf8");
 assert.match(ui,/\{id:"misi-pulau",title:"Misi Pulau"\}/);
 assert.match(ui,/Didukung saat ini: pilihan ganda/);
});

test("solo and room clients both fetch the same server pack and submit TKA choices for validation",async()=>{
 const [solo,room,view]=await Promise.all([
  readFile(new URL("../app/games/misi-pulau/solo-client.tsx",import.meta.url),"utf8"),
  readFile(new URL("../app/games/misi-pulau/client.tsx",import.meta.url),"utf8"),
  readFile(new URL("../app/games/misi-pulau/game-view.tsx",import.meta.url),"utf8"),
 ]);
 for(const source of [solo,room]){
  assert.match(source,/misi-pulau-question-pack/);
  assert.match(source,/misi-pulau-answer/);
  assert.match(source,/applyTkaMissionQuestionPack/);
  assert.match(source,/typeof data\?\.isCorrect!=="boolean"/);
  assert.doesNotMatch(source,/correct_option|answerKey/);
 }
 assert.match(view,/active\.options\?\.length/);
 assert.match(view,/onAnswer\(index\)/);
});
