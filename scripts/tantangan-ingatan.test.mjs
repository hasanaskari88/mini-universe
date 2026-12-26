import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createMemoryDeck, formatElapsed, isMatchingPair } from "../public/games/tantangan-ingatan-core.mjs";
test("memory deck contains eight unique multiplication/division equation-answer pairs",()=>{const deck=createMemoryDeck(12345);assert.equal(deck.length,16);assert.equal(new Set(deck.map(card=>card.id)).size,16);assert.equal(new Set(deck.map(card=>card.pairId)).size,8);for(const pairId of new Set(deck.map(card=>card.pairId))){const pair=deck.filter(card=>card.pairId===pairId);assert.equal(pair.length,2);assert.deepEqual(pair.map(card=>card.kind).sort(),["answer","equation"]);const equation=pair.find(card=>card.kind==="equation"),answer=pair.find(card=>card.kind==="answer");const [left,right]=equation.text.split(/[×÷]/).map(value=>Number(value.trim()));const expected=equation.text.includes("×")?left*right:left/right;assert.equal(Number(answer.text),expected);assert.ok(expected>=1&&expected<=100);if(equation.text.includes("×")){assert.ok(left>=1&&left<=10&&right>=1&&right<=10);}else{assert.ok(left>=1&&left<=100&&right>=1&&right<=10&&expected>=1&&expected<=10);assert.equal(left,right*expected);}}});
test("memory deck shuffle is deterministic for a seed and changes with another seed",()=>{assert.deepEqual(createMemoryDeck(77),createMemoryDeck(77));assert.notDeepEqual(createMemoryDeck(77).map(card=>card.id),createMemoryDeck(78).map(card=>card.id));});
test("only distinct equation and answer cards from the same fact form a match",()=>{const deck=createMemoryDeck(1),equation=deck.find(card=>card.kind==="equation"),answer=deck.find(card=>card.pairId===equation.pairId&&card.kind==="answer"),otherAnswer=deck.find(card=>card.kind==="answer"&&card.pairId!==equation.pairId);assert.equal(isMatchingPair(equation,answer),true);assert.equal(isMatchingPair(equation,equation),false);assert.equal(isMatchingPair(equation,otherAnswer),false);assert.equal(isMatchingPair(null,answer),false);});
test("elapsed time is formatted safely",()=>{assert.equal(formatElapsed(0),"00:00");assert.equal(formatElapsed(59999),"00:59");assert.equal(formatElapsed(61000),"01:01");assert.equal(formatElapsed(-10),"00:00");assert.equal(formatElapsed(Number.NaN),"00:00");});
test("standalone memory game is linked from Lounge and does not call backend services",async()=>{const [catalog,html]=await Promise.all([readFile(new URL("../app/games/catalog.ts",import.meta.url),"utf8"),readFile(new URL("../public/games/tantangan-ingatan.html",import.meta.url),"utf8")]);assert.match(catalog,/id: "tantangan-ingatan"/);assert.match(catalog,/href: "\/games\/tantangan-ingatan\.html"/);assert.match(catalog,/resultPolicy: "local-only"/);assert.match(html,/import \{ createMemoryDeck, isMatchingPair, formatElapsed \}/);assert.doesNotMatch(html,/supabase|fetch\(|XMLHttpRequest|GrisanUniverseResult/);assert.match(html,/Tantangan Ingatan/);});

test("restarting during a mismatch clears the pending reveal timer", async () => {
  const html = await readFile(new URL("../public/games/tantangan-ingatan.html", import.meta.url), "utf8");
  assert.match(html, /mismatchTimer=null/);
  assert.match(html, /if\(mismatchTimer!==null\)\{clearTimeout\(mismatchTimer\);mismatchTimer=null;\}/);
  assert.match(html, /mismatchTimer=setTimeout\(\(\)=>\{mismatchTimer=null;/);
});

test("3D memory board renders real Three.js tiles with raycast interaction and animated reveal", async () => {
 const html=await readFile(new URL("../public/games/tantangan-ingatan.html",import.meta.url),"utf8");
 assert.match(html,/THREE\.WebGLRenderer/);
 assert.match(html,/new THREE\.BoxGeometry/);
 assert.match(html,/new THREE\.CanvasTexture/);
 assert.match(html,/new THREE\.Raycaster/);
 assert.match(html,/canvas\.addEventListener\("pointerdown",onPointer\)/);
 assert.match(html,/tile\.scale\.y=\.18\+Math\.sin\(d\.flip\*Math\.PI\)\*\.82/);
 assert.match(html,/d\.face\.visible=d\.flip>\.5/);
 assert.match(html,/mismatchTimer=setTimeout/);
 assert.doesNotMatch(html,/supabase|fetch\(|XMLHttpRequest|GrisanUniverseResult/);
});

test("memory game builds its deck before init and reports renderer failures instead of leaving a black screen", async () => {
 const html=await readFile(new URL("../public/games/tantangan-ingatan.html",import.meta.url),"utf8");
 assert.match(html,/deck=createMemoryDeck\(Date\.now\(\)\)/);
 assert.match(html,/function init\(\)\{if\(!window\.THREE\)throw new Error/);
 assert.match(html,/try\{init\(\);reset\(\)\}catch\(error\)/);
 assert.match(html,/id="renderError"/);
 assert.match(html,/Mesin grafis 3D belum berhasil dimuat/);
 assert.match(html,/new THREE\.WebGLRenderer\(\{canvas,antialias:true,alpha:false\}\)/);
 assert.match(html,/renderer\.setClearColor\(0x91e1e8,1\)/);
 assert.match(html,/function animate\(\)\{requestAnimationFrame\(animate\)/);
 assert.doesNotMatch(html,/for\(let i=0;i<16;i\+\+\)\{const card=deck\[i\];makeTile\(card,i\)\}function init/);
});
