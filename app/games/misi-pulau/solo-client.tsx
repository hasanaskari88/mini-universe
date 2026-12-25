"use client";
import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import {createClient} from "@/lib/supabase/client";
import MisiPulauGameView from "./game-view";
import {activateMissionQuestion,answerMissionQuestion,applyTkaMissionQuestionPack,createMissionRun,finishMissionRun,type MissionRun} from "../../../lib/games/misi-pulau-free-roam.mjs";
import type {AvatarConfig} from "../../components/avatar-model";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
type Checkpoint={version:2;matchId:string;position:{x:number;z:number;rotation:number};completedQuestionIds:string[];wrongAnswers:number;startedAt:number};
function restore(saved:unknown,playerId:string):MissionRun|null{
 if(!saved||typeof saved!=="object")return null;const c=saved as Partial<Checkpoint>;
 if(c.version!==2||typeof c.matchId!=="string"||!UUID.test(c.matchId)||!Number.isFinite(c.startedAt)||!c.position||![c.position.x,c.position.z,c.position.rotation].every(Number.isFinite)||Math.hypot(c.position.x!,c.position.z!)>30||Math.abs(c.position.rotation!)>7||!Array.isArray(c.completedQuestionIds)||c.completedQuestionIds.length>20||c.completedQuestionIds.some(id=>typeof id!=="string"||!/^soal-(0[1-9]|1[0-9]|20)$/.test(id))||new Set(c.completedQuestionIds).size!==c.completedQuestionIds.length||!Number.isInteger(c.wrongAnswers)||c.wrongAnswers!<0||c.wrongAnswers!>1000)return null;
 const run=createMissionRun(c.matchId,playerId,c.startedAt!);run.position={...c.position};run.completedQuestionIds=[...c.completedQuestionIds];run.wrongAnswers=c.wrongAnswers!;return run;
}
export default function MisiPulauSoloClient(){
 const supabase=useMemo(()=>createClient(),[]);const [playerId,setPlayerId]=useState("");const [playerName,setPlayerName]=useState("Penjelajah");const [avatarKey,setAvatarKey]=useState("explorer-01");const [avatarConfig,setAvatarConfig]=useState<AvatarConfig|undefined>();
 const [run,setRun]=useState<MissionRun|null>(null);const [loading,setLoading]=useState(true);const [saving,setSaving]=useState(false);const [resultSaved,setResultSaved]=useState(false);const [resultPoints,setResultPoints]=useState(0);const [resultError,setResultError]=useState("");const [answerFeedback,setAnswerFeedback]=useState("");const [checkpointError,setCheckpointError]=useState("");const [answerPending,setAnswerPending]=useState(false);const [questionNotice,setQuestionNotice]=useState("");
 const runRef=useRef<MissionRun|null>(null);const alive=useRef(true);const resultBusy=useRef(false);const savedRun=useRef("");const saveBusy=useRef(false);
 const rpc=(supabase as unknown as {rpc:(name:string,args?:Record<string,unknown>)=>PromiseLike<{data:unknown;error:{message:string}|null}>}).rpc.bind(supabase);
 const commit=useCallback((next:MissionRun)=>{runRef.current=next;setRun(next);},[]);
 const attachQuestionPack=useCallback(async(current:MissionRun)=>{
  const {data,error}=await supabase.functions.invoke("universe-games",{body:{action:"misi-pulau-question-pack",runId:current.matchId}});
  if(error||data?.error)return {run:current,notice:"Paket soal TKA belum dapat dimuat. Misi tetap memakai soal bawaan."};
  const response=data as {mode?:string;packageId?:string;packageTitle?:string;questions?:{sourceQuestionId:string;question:string;options:string[]}[];notice?:string};
  if(response.mode==="tka"&&response.packageId&&Array.isArray(response.questions)&&response.questions.length){
   return {run:applyTkaMissionQuestionPack(current,response.packageId,response.questions),notice:"Paket TKA aktif: "+(response.packageTitle??"Paket pilihan admin")+" · "+response.questions.length+" soal pilihan ganda; sisanya memakai soal bawaan."};
  }
  return {run:current,notice:response.notice??""};
 },[supabase]);

 const checkpoint=useCallback(async(current:MissionRun)=>{while(saveBusy.current)await new Promise<void>(resolve=>window.setTimeout(resolve,25));saveBusy.current=true;setSaving(true);setCheckpointError("");try{const payload:Checkpoint={version:2,matchId:current.matchId,position:current.position,completedQuestionIds:current.completedQuestionIds,wrongAnswers:current.wrongAnswers,startedAt:current.startedAt};const {error}=await rpc("save_misi_pulau_checkpoint",{p_checkpoint:payload});if(error)throw error;}catch{if(alive.current)setCheckpointError("Checkpoint belum tersimpan. Progres di halaman ini tetap aman; coba simpan lagi.");}finally{saveBusy.current=false;if(alive.current)setSaving(false);}},[supabase]);
 const saveResult=useCallback(async()=>{const current=runRef.current;if(!current||current.status!=="won"||savedRun.current===current.matchId||resultBusy.current)return;resultBusy.current=true;setResultError("");try{const {data,error}=await rpc("record_misi_pulau_result",{p_run_id:current.matchId,p_elapsed_ms:current.elapsedMs,p_correct_count:current.completedQuestionIds.length,p_total_questions:current.questions.length,p_wrong_answers:current.wrongAnswers,p_mode:"solo"});if(error)throw error;const response=data as {pointsAwarded?:number}|null;savedRun.current=current.matchId;if(alive.current&&runRef.current?.matchId===current.matchId){setResultSaved(true);setResultPoints(Number(response?.pointsAwarded??current.points));}}catch{if(alive.current)setResultError("Hasil belum tersimpan. Tekan COBA SIMPAN LAGI; petualangan tidak perlu diulang.");}finally{resultBusy.current=false;}},[supabase]);
 useEffect(()=>{alive.current=true;let active=true;const init=async()=>{try{const {data:auth,error:authError}=await supabase.auth.getUser();if(authError||!auth.user)throw new Error("Silakan masuk ke akun pemain untuk menyimpan hasil.");if(!active)return;setPlayerId(auth.user.id);const [{data:profile},{data:saved,error:loadError}]=await Promise.all([supabase.from("game_profiles").select("display_name,avatar_key,avatar_config").eq("id",auth.user.id).maybeSingle(),rpc("get_misi_pulau_checkpoint")]);if(loadError)throw loadError;if(!active)return;setPlayerName(profile?.display_name||"Penjelajah");setAvatarKey(profile?.avatar_key||"explorer-01");setAvatarConfig(profile?.avatar_config as AvatarConfig|undefined);const savedRecord=saved as {checkpoint?:unknown}|null;let current=restore(savedRecord?.checkpoint,auth.user.id);const isNewRun=!current;if(!current)current=createMissionRun(crypto.randomUUID(),auth.user.id,Date.now());const prepared=await attachQuestionPack(current);current=prepared.run;if(!active)return;setQuestionNotice(prepared.notice);commit(current);if(isNewRun)await checkpoint(current);}catch(e){if(active)setCheckpointError(e instanceof Error?e.message:"Misi Pulau belum dapat dimuat.");}finally{if(active)setLoading(false);}};void init();return()=>{active=false;alive.current=false;};},[supabase,commit,checkpoint,attachQuestionPack]);
 useEffect(()=>{if(run?.status==="won")void saveResult();},[run?.status,saveResult]);
 const onPosition=(position:{x:number;z:number;rotation:number})=>{const current=runRef.current;if(current&&current.status==="playing")commit({...current,position});};
 const onCheckpoint=(questionId:string)=>{const current=runRef.current;if(!current||current.status!=="playing")return;const result=activateMissionQuestion(current,questionId);if(result.ok){setAnswerFeedback("");commit(result.run);}};
 const onAnswer=async(value:number)=>{
  const current=runRef.current;if(!current||answerPending)return;
  const question=current.questions.find(item=>item.id===current.activeQuestionId);if(!question)return;
  if(question.source==="tka"){
   if(!current.questionPackageId||!question.sourceQuestionId)return;
   setAnswerPending(true);
   try{
    const {data,error}=await supabase.functions.invoke("universe-games",{body:{action:"misi-pulau-answer",packageId:current.questionPackageId,questionId:question.sourceQuestionId,selectedIndex:value}});
    if(error||data?.error||typeof data?.isCorrect!=="boolean"){setAnswerFeedback(data?.error??"Jawaban belum dapat diperiksa. Coba lagi.");return;}
    if(runRef.current?.activeQuestionId!==question.id)return;
    const result=answerMissionQuestion(current,value,data?.isCorrect===true);if(!result.ok)return;
    commit(result.run);setAnswerFeedback(result.correct?"Benar! Kristal berhasil dikumpulkan.":"Belum tepat. Coba lagi.");
    if(result.correct&&result.run.completedQuestionIds.length%5===0&&result.run.completedQuestionIds.length<20)void checkpoint(result.run);
   }catch{setAnswerFeedback("Koneksi pemeriksaan jawaban terputus. Coba lagi.");}
   finally{setAnswerPending(false);}
   return;
  }
  const result=answerMissionQuestion(current,value);if(!result.ok)return;commit(result.run);setAnswerFeedback(result.correct?"Benar! Kristal berhasil dikumpulkan.":"Belum tepat. Coba hitung lagi.");if(result.correct&&result.run.completedQuestionIds.length%5===0&&result.run.completedQuestionIds.length<20)void checkpoint(result.run);
 };
 const onFinish=()=>{const current=runRef.current;if(!current||current.status!=="playing")return;const result=finishMissionRun(current,Math.max(1000,Date.now()-current.startedAt));if(result.ok){commit(result.run);}};
 const onPauseSave=(elapsedMs:number)=>{const current=runRef.current;if(!current||current.status!=="playing")return;const pausedRun={...current,startedAt:Date.now()-Math.max(0,elapsedMs)};commit(pausedRun);void checkpoint(pausedRun);};
 const retrySave=()=>{savedRun.current="";void saveResult();};const newJourney=()=>{if(!playerId)return;setResultSaved(false);setResultPoints(0);setResultError("");setAnswerFeedback("");savedRun.current="";void (async()=>{const fresh=createMissionRun(crypto.randomUUID(),playerId,Date.now());const prepared=await attachQuestionPack(fresh);setQuestionNotice(prepared.notice);commit(prepared.run);void checkpoint(prepared.run);})();};
 const current=run;const active=Boolean(current?.activeQuestionId);const retryCheckpoint=()=>{if(runRef.current)void checkpoint(runRef.current);};
 return <>{checkpointError?<div className="misi-pulau-toast" role="status">{checkpointError} <button type="button" onClick={retryCheckpoint}>SIMPAN LAGI</button></div>:null}{loading||!current?<div className="misi-pulau-loading">Menyiapkan dunia pulau…</div>:<MisiPulauGameView run={current} playerId={playerId} playerName={playerName} avatarKey={avatarKey} avatarConfig={avatarConfig} disabled={loading||active||current.status!=="playing"} saving={saving} resultSaved={resultSaved} resultPoints={resultPoints} resultError={resultError} answerFeedback={answerFeedback} answerPending={answerPending} questionNotice={questionNotice} backHref="/games" onPosition={onPosition} onCheckpoint={onCheckpoint} onAnswer={onAnswer} onFinish={onFinish} onRetrySave={retrySave} onNewJourney={newJourney} onPauseSave={onPauseSave}/>}</>;
}
