import assert from "node:assert/strict";
import test from "node:test";
import { createAttemptQuestion, nextAttemptQuestion, normalizeRacingQuestion } from "../supabase/functions/racing-game/question-bank.mjs";

const pack=Array.from({length:12},(_,i)=>({prompt:"Soal unik "+i,options:[String(i),String(i+20),String(i+40),String(i+60)],answerIndex:1,explanation:"Pembahasan "+i}));

test("a racing attempt receives exactly five distinct questions from the bank",()=>{
 const first=createAttemptQuestion(pack,4,()=>0.37),seen=[first.prompt];let current=first;
 while((current=nextAttemptQuestion(current)))seen.push(current.prompt);
 assert.equal(seen.length,5);assert.equal(new Set(seen).size,5);assert.ok(seen.every(prompt=>pack.some(q=>q.prompt===prompt)));
});
test("the next question advances from the private snapshot without repeating",()=>{
 const first=createAttemptQuestion(pack,3,()=>0.61);const seen=[first.prompt];let current=first;
 for(let i=0;i<4;i++){current=nextAttemptQuestion(current);assert.ok(current);assert.equal(current.grade,3);assert.ok(Array.isArray(current.choices));seen.push(current.prompt);}
 assert.equal(nextAttemptQuestion(current),null);assert.equal(new Set(seen).size,5);
});
test("different random streams can produce different attempt sets",()=>{
 const a=createAttemptQuestion(pack,3,()=>0.13),b=createAttemptQuestion(pack,3,()=>0.83);
 assert.notDeepEqual([a.prompt,...a.remainingQuestions.map(q=>q.prompt)],[b.prompt,...b.remainingQuestions.map(q=>q.prompt)]);
});
test("invalid questions are rejected before a race can start",()=>{
 assert.throws(()=>normalizeRacingQuestion({prompt:"bad",options:["1","1","2","3"],answerIndex:0},3));
 assert.throws(()=>createAttemptQuestion(pack.slice(0,4),3));
});
