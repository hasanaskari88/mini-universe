const MAP_RADIUS = 30;
const EXIT = { x: 0, z: 27 };
const CHECKPOINTS = [
  [-16,-15],[-7,-20],[5,-19],[16,-14],[20,-3],[16,10],[7,18],[-6,19],[-17,12],[-21,0],[-13,-5],[-3,-11],[9,-8],[12,4],[-4,8],[-24,-8],[23,1],[0,22],[-10,25],[20,-20],
];
const ACTIVITY_LAYOUTS = [
 {type:"treasure",title:"Berburu Pecahan Bintang",description:"Temukan 3 pecahan bintang yang tersebar di pulau.",items:[[-5,-9],[11,11],[2,-3]]},
 {type:"obstacle",title:"Lintasan Gerbang",description:"Lewati 3 gerbang cahaya secara berurutan.",items:[[-12,5],[1,16],[14,-2]]},
 {type:"treasure",title:"Harta Karun Terakhir",description:"Kumpulkan 3 permata untuk membuka jalan menuju portal.",items:[[-20,-3],[9,-17],[18,12]]},
];
const TREES = [
  [-22,-19],[-19,-8],[-21,9],[-13,16],[-9,-15],[-3,-22],[4,-12],[8,-23],[14,-7],[22,7],[21,17],[0,14],[4,5],[-8,3],[-16,1],
];
function hash(value){let h=2166136261;for(const c of String(value)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){let value=seed>>>0;return()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};}
function makeQuestions(matchId){
 const random=rng(hash(matchId+":misi-pulau-questions"));
 const seen=new Set();
 return CHECKPOINTS.map(([x,z],index)=>{
  const multiply=index%3!==1;
  let a=1,b=1,key="";
  for(let attempt=0;attempt<100;attempt++){
   if(multiply){a=1+Math.floor(random()*10);b=1+Math.floor(random()*10);if(a>b)[a,b]=[b,a];key="m:"+a+":"+b;}
   else{a=1+Math.floor(random()*10);b=1+Math.floor(random()*10);key="d:"+a+":"+b;}
   if(!seen.has(key)){seen.add(key);break;}
  }
  const answer=multiply?a*b:b;
  const expression=multiply?a+" × "+b+" = ?":(a*b)+" ÷ "+a+" = ?";
  const stories=[
   multiply?`Ada ${a} peti, setiap peti berisi ${b} kristal. Berapa semuanya?`:`Ada ${a*b} kristal dibagi rata ke ${a} petualang. Berapa tiap orang?`,
   multiply?`Setiap pulau kecil punya ${b} pohon. Ada ${a} pulau. Berapa pohon seluruhnya?`:`Sebanyak ${a*b} koin dibagikan ke ${a} tim sama rata. Berapa koin per tim?`,
   multiply?`Ada ${a} kelompok, tiap kelompok mengumpulkan ${b} bintang. Berapa bintang terkumpul?`:`Sebanyak ${a*b} mutiara dimasukkan sama rata ke ${a} peti. Berapa tiap peti?`,
  ];
  const story=index%2===0;
  return {id:"soal-"+(index+1),index:index+1,x,z,question:story?stories[index%stories.length]:expression,expression,answer,explanation:expression.replace(" = ?", " = "+answer)};
 });
}
export function createMissionRun(matchId,playerId,startedAt=Date.now()){
 if(typeof matchId!=="string"||!matchId.trim()||matchId.length>80)throw new TypeError("matchId tidak valid");
 if(typeof playerId!=="string"||!playerId.trim()||playerId.length>80)throw new TypeError("playerId tidak valid");
 if(!Number.isFinite(startedAt)||startedAt<=0)throw new TypeError("startedAt tidak valid");
 const angle=(hash(playerId)%6283)/1000;const spawn=playerId==="solo"?{x:0,z:0}:{x:Math.cos(angle)*1.7,z:Math.sin(angle)*1.7};
 return {version:2,matchId,playerId,startedAt,mapRadius:MAP_RADIUS,exit:{...EXIT},questions:makeQuestions(matchId),position:{...spawn,rotation:angle},completedQuestionIds:[],activeQuestionId:null,completedActivityStages:[],collectedActivityItems:[],activityGateProgress:0,wrongAnswers:0,status:"playing",elapsedMs:null,points:0};
}
function hasPendingMissionActivity(run){
 if(!run||run.status!=="playing"||!Array.isArray(run.completedQuestionIds)||!Array.isArray(run.questions))return false;
 const completed=run.completedQuestionIds.length;
 if(completed===0||completed>=run.questions.length||completed%5!==0)return false;
 const stage=completed/5-1;
 return !run.completedActivityStages?.includes(stage);
}
export function getActiveMissionActivity(run){
 if(!run||run.status!=="playing"||run.activeQuestionId!==null||!hasPendingMissionActivity(run))return null;
 const completed=run.completedQuestionIds.length;
 const stage=completed/5-1,layout=ACTIVITY_LAYOUTS[stage];
 if(!layout||run.completedActivityStages?.includes(stage))return null;
 return {id:"activity-"+stage,stage,type:layout.type,title:layout.title,description:layout.description,items:layout.items.map(([x,z],index)=>({id:"activity-"+stage+"-item-"+index,x,z})),progress:layout.type==="treasure"?(run.collectedActivityItems??[]).filter(id=>id.startsWith("activity-"+stage+"-item-")).length:(run.activityGateProgress??0),required:layout.items.length};
}
export function advanceMissionActivity(run,itemId){
 const activity=getActiveMissionActivity(run);
 if(!activity||typeof itemId!=="string")return {ok:false,reason:"no_active_activity",run,completed:false};
 const item=activity.items.find(entry=>entry.id===itemId);
 if(!item)return {ok:false,reason:"invalid_activity_item",run,completed:false};
 if(activity.type==="treasure"){
  if((run.collectedActivityItems??[]).includes(itemId))return {ok:false,reason:"activity_item_already_collected",run,completed:false};
  const collected=[...(run.collectedActivityItems??[]),itemId];
  const done=collected.filter(id=>id.startsWith("activity-"+activity.stage+"-item-")).length>=activity.required;
  const next={...run,collectedActivityItems:collected,completedActivityStages:done?[...(run.completedActivityStages??[]),activity.stage]:[...(run.completedActivityStages??[])]};
  return {ok:true,run:next,completed:done};
 }
 const expected=activity.items[activity.progress];
 if(!expected||expected.id!==itemId)return {ok:false,reason:"activity_gate_out_of_order",run,completed:false};
 const progress=activity.progress+1,done=progress>=activity.required;
 const next={...run,activityGateProgress:done?0:progress,completedActivityStages:done?[...(run.completedActivityStages??[]),activity.stage]:[...(run.completedActivityStages??[])]};
 return {ok:true,run:next,completed:done};
}
export function activateMissionQuestion(run,questionId){
 if(!run||run.status!=="playing"||run.activeQuestionId!==null||getActiveMissionActivity(run))return {ok:false,reason:"run_not_ready",run};
 const question=run.questions.find(item=>item.id===questionId);
 if(!question||run.completedQuestionIds.includes(questionId))return {ok:false,reason:"question_unavailable",run};
 return {ok:true,run:{...run,activeQuestionId:questionId}};
}
export function answerMissionQuestion(run,value){
 if(!run||run.status!=="playing"||!run.activeQuestionId)return {ok:false,reason:"no_active_question",run};
 if(hasPendingMissionActivity(run))return {ok:false,reason:"activity_incomplete",run};
 if(!Number.isSafeInteger(value)||value<0||value>1000)return {ok:false,reason:"invalid_answer",run};
 const question=run.questions.find(item=>item.id===run.activeQuestionId);
 if(!question)return {ok:false,reason:"question_not_found",run};
 const correct=question.source==="tka"?value===question.answerIndex:value===question.answer;
 if(!correct)return {ok:true,correct:false,run:{...run,wrongAnswers:run.wrongAnswers+1},explanation:question.explanation??null,correctOptionIndex:question.source==="tka"?question.answerIndex:undefined};
 const next={...run,completedQuestionIds:[...run.completedQuestionIds,question.id],activeQuestionId:null};
 return {ok:true,correct:true,run:next,explanation:question.explanation??null,correctOptionIndex:question.source==="tka"?question.answerIndex:undefined};
}
export function finishMissionRun(run,elapsedMs){
 if(!run||run.status!=="playing")return {ok:false,reason:"run_not_playing",run};
 if(run.completedQuestionIds.length!==run.questions.length||run.activeQuestionId!==null)return {ok:false,reason:"questions_incomplete",run};
 if(hasPendingMissionActivity(run)||![0,1,2].every(stage=>run.completedActivityStages?.includes(stage)))return {ok:false,reason:"activities_incomplete",run};
 if(!Number.isSafeInteger(elapsedMs)||elapsedMs<1000||elapsedMs>7200000)return {ok:false,reason:"invalid_elapsed_time",run};
 const speedBonus=Math.max(0,200-Math.floor(elapsedMs/5000));
 const points=Math.max(0,Math.min(5000,200+speedBonus-run.wrongAnswers*5));
 return {ok:true,run:{...run,status:"won",elapsedMs,points}};
}
export function getMissionWorldLayout(matchId){
 return {radius:MAP_RADIUS,start:{x:0,z:0},exit:{...EXIT},trees:TREES.map(([x,z])=>({x,z})),questions:makeQuestions(matchId).map(({id,index,x,z})=>({id,index,x,z}))};
}
export function calculateMissionScore(elapsedMs,wrongAnswers=0){
 if(!Number.isSafeInteger(elapsedMs)||elapsedMs<0||!Number.isSafeInteger(wrongAnswers)||wrongAnswers<0)throw new TypeError("parameter skor tidak valid");
 return Math.max(0,Math.min(5000,200+Math.max(0,200-Math.floor(elapsedMs/5000))-wrongAnswers*5));
}

/** Resolve one nearby unanswered station and re-arm only after its answer is completed. */
export function getMissionCheckpointTrigger(run, position, triggeredQuestionId, radius = 2.1) {
  if (!run || run.status !== "playing" || run.activeQuestionId !== null || getActiveMissionActivity(run)) {
    return { questionId: null, resetTriggered: false };
  }
  if (triggeredQuestionId) {
    if (run.completedQuestionIds.includes(triggeredQuestionId)) {
      return { questionId: null, resetTriggered: true };
    }
    return { questionId: null, resetTriggered: false };
  }
  const question = run.questions.find(item =>
    !run.completedQuestionIds.includes(item.id) &&
    Math.hypot(position.x - item.x, position.z - item.z) < radius
  );
  return { questionId: question?.id ?? null, resetTriggered: false };
}

/** Camera-relative yaw offset that points the view toward the island exit. */
export function getMissionExitBearing(position, cameraYaw = 0) {
  if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.z) || !Number.isFinite(cameraYaw)) throw new TypeError("posisi arah gerbang tidak valid");
  const targetYaw = Math.atan2(EXIT.x - position.x, EXIT.z - position.z);
  return Math.atan2(Math.sin(targetYaw - cameraYaw), Math.cos(targetYaw - cameraYaw));
}

/** Attach a server-selected learning pack, including its answer key, to the twenty island checkpoints. */
export function applyTkaMissionQuestionPack(run, packageId, pack) {
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
 if(!run||!uuid.test(packageId)||!Array.isArray(pack)||pack.length<1||pack.length>20)return run;
 const seen=new Set();
 const normalized=[];
 for(const item of pack){
  if(!item||typeof item!=="object"||typeof item.sourceQuestionId!=="string"||!uuid.test(item.sourceQuestionId)||seen.has(item.sourceQuestionId)||typeof item.question!=="string"||!item.question.trim()||item.question.length>8000||!Array.isArray(item.options)||item.options.length<2||item.options.length>6||item.options.some(option=>typeof option!=="string"||!option.trim()||option.length>2000)||!Number.isInteger(item.answerIndex)||item.answerIndex<0||item.answerIndex>=item.options.length||typeof item.explanation!=="string"||item.explanation.length>3000)return run;
  seen.add(item.sourceQuestionId);normalized.push(item);
 }
 const questions=run.questions.map((current,index)=>{
  const item=normalized[index];if(!item)return current;
  return {id:current.id,index:current.index,x:current.x,z:current.z,question:item.question.trim(),expression:item.question.trim(),source:"tka",sourceQuestionId:item.sourceQuestionId,options:item.options.map(option=>option.trim()),answerIndex:item.answerIndex,explanation:item.explanation.trim()};
 });
 return {...run,questions,questionPackageId:packageId};
}

/** Create a small, non-authoritative browser snapshot for resuming solo island activities. */
export function createMissionActivitySnapshot(run){
 if(!run||run.status!=="playing")return null;
 return {version:1,matchId:run.matchId,playerId:run.playerId,startedAt:run.startedAt,completedActivityStages:[...(run.completedActivityStages??[])],collectedActivityItems:[...(run.collectedActivityItems??[])],activityGateProgress:run.activityGateProgress??0};
}

/** Restore only validated activity progress when the snapshot belongs to this exact solo run. */
export function restoreMissionActivitySnapshot(run,snapshot){
 if(!run||!snapshot||typeof snapshot!=="object"||snapshot.version!==1||snapshot.matchId!==run.matchId||snapshot.playerId!==run.playerId||snapshot.startedAt!==run.startedAt)return run;
 const count=run.completedQuestionIds.length;
 const stages=snapshot.completedActivityStages;
 const collected=snapshot.collectedActivityItems;
 const gate=snapshot.activityGateProgress;
 if(!Array.isArray(stages)||stages.length>3||stages.some((stage,index)=>!Number.isInteger(stage)||stage<0||stage>2||(index>0&&stage<=stages[index-1])))return run;
 if(!Array.isArray(collected)||collected.length>9||collected.some((id,index)=>typeof id!=="string"||!/^activity-[02]-item-[0-2]$/.test(id)||(index>0&&collected.indexOf(id)!==index)))return run;
 if(!Number.isInteger(gate)||gate<0||gate>2)return run;
 const has=stage=>stages.includes(stage);
 if(stages.some(stage=>count<(stage+1)*5)||has(1)&&!has(0)||has(2)&&(!has(0)||!has(1)))return run;
 if(count>=6&&!has(0)||count>=11&&!has(1)||count>=16&&!has(2))return run;
 for(const stage of [0,2]){
  const items=collected.filter(id=>id.startsWith("activity-"+stage+"-item-"));
  const unlocked=count>=(stage+1)*5;
  if(items.length>0&&!unlocked||has(stage)&&items.length!==3||!has(stage)&&items.length>=3)return run;
 }
 if(gate>0&&(count<10||!has(0)||has(1)))return run;
 if(has(1)&&gate!==0)return run;
 return {...run,completedActivityStages:[...stages],collectedActivityItems:[...collected],activityGateProgress:gate};
}
