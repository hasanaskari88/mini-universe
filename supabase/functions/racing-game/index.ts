import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:Record<string,unknown>,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
type StoredQuestion={prompt:string;answer:number;choices:number[];hint:string;grade:number};
const TOTAL=5;
function shuffled<T>(items:T[]):T[]{const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function makeQuestion(grade:number):StoredQuestion{
 const max=10,min=1;
 const first=min+Math.floor(Math.random()*(max-min+1)),second=min+Math.floor(Math.random()*(max-min+1));
 const division=Math.random()<.5,answer=division?first:first*second;
 const prompt=division?`${first*second} ÷ ${second} = ?`:`${first} × ${second} = ?`;
 const candidates=new Set<number>([answer]);
 while(candidates.size<4){const delta=1+Math.floor(Math.random()*Math.max(8,Math.round(max*2)));const option=Math.random()>.5?answer+delta:Math.max(1,answer-delta);if(option!==answer)candidates.add(option);}
 const hint=division?`${first*second} dibagi menjadi kelompok berisi ${second}. Setiap kelompok berisi ${answer}.`:`${first} kelompok, masing-masing berisi ${second}. Jadi ${first} × ${second} = ${answer}.`;
 return {prompt,answer,choices:shuffled([...candidates]),hint,grade};
}
function publicQuestion(q:StoredQuestion,round:number){return {prompt:q.prompt,choices:q.choices,round,total:TOTAL};}
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply({error:"Metode tidak diizinkan."},405);
 const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),authHeader=req.headers.get("Authorization");
 if(!url||!anon||!service||!authHeader)return reply({error:"Konfigurasi layanan belum lengkap."},500);
 const token=authHeader.replace(/^Bearer\s+/i,"").trim();if(!token)return reply({error:"Silakan masuk terlebih dahulu."},401);
 const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:userData,error:userError}=await auth.auth.getUser(token);
 if(userError||!userData.user)return reply({error:"Sesi login tidak valid. Silakan masuk kembali."},401);
 const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:profile,error:profileError}=await admin.from("game_profiles").select("role").eq("id",userData.user.id).maybeSingle();
 if(profileError||!profile||!["player","admin"].includes(profile.role))return reply({error:"Akun ini belum memiliki izin bermain."},403);
 let body:Record<string,unknown>;try{body=await req.json();}catch{return reply({error:"Permintaan tidak valid."},400);}
 if(body.action==="start"){
  const grade=Number(body.grade);if(![3,4,5,6].includes(grade))return reply({error:"Pilih kelas 3, 4, 5, atau 6."},400);
  const now=new Date().toISOString();
  const {error:closeError}=await admin.from("racing_attempts")
   .update({status:"failed",completed_at:now,updated_at:now})
   .eq("player_id",userData.user.id).eq("status","active");
  if(closeError)return reply({error:"Balapan sebelumnya belum dapat ditutup. Coba lagi."},500);
  const question=makeQuestion(grade);
  const {data:attempt,error}=await admin.from("racing_attempts")
   .insert({player_id:userData.user.id,question,current_round:1,correct_count:0,boost:0,question_started_at:now})
   .select("id").single();
  if(error||!attempt)return reply({error:"Belum dapat memulai petualangan. Coba lagi."},500);
  return reply({attemptId:attempt.id,grade,question:publicQuestion(question,1)});
 }
 if(body.action==="fail"){
  const attemptId=typeof body.attemptId==="string"?body.attemptId:"";
  if(!/^[0-9a-f-]{36}$/i.test(attemptId))return reply({error:"Petualangan tidak valid."},400);
  const now=new Date().toISOString();
  const {data:failed,error:failError}=await admin.from("racing_attempts").update({status:"failed",completed_at:now,updated_at:now}).eq("id",attemptId).eq("player_id",userData.user.id).eq("status","active").select("id").maybeSingle();
  if(failError)return reply({error:"Status petualangan belum dapat disimpan."},500);
  return reply({failed:Boolean(failed)});
 }
 if(body.action==="answer"){
  const attemptId=typeof body.attemptId==="string"?body.attemptId:"",choice=Number(body.choice),expectedRound=Number(body.round);
  if(!/^[0-9a-f-]{36}$/i.test(attemptId)||!Number.isInteger(choice)||!Number.isInteger(expectedRound))return reply({error:"Jawaban tidak valid."},400);
  const {data:attempt,error}=await admin.from("racing_attempts").select("id,player_id,current_round,correct_count,boost,question,status,updated_at,question_started_at").eq("id",attemptId).eq("player_id",userData.user.id).maybeSingle();
  if(error||!attempt||attempt.status!=="active")return reply({error:"Petualangan tidak ditemukan atau sudah selesai."},404);
  if(attempt.current_round!==expectedRound)return reply({error:"Jawaban ronde ini sudah dikirim. Lanjutkan ke soal berikutnya."},409);
  const q=attempt.question as StoredQuestion;
  if(!Array.isArray(q.choices)||!q.choices.includes(choice))return reply({error:"Pilihan jawaban tidak tersedia pada soal ini."},400);
  const right=choice===q.answer,elapsed=Math.max(0,(Date.now()-new Date(attempt.question_started_at).getTime())/1000);
  const gain=right?Math.max(8,Math.round(24-Math.min(elapsed,8)*2)):0,correctCount=attempt.correct_count+(right?1:0),boost=Math.min(100,attempt.boost+gain),finished=attempt.current_round>=TOTAL;
  const nextQuestion=finished?null:makeQuestion(q.grade),now=new Date().toISOString();
  let points:number|null=null;
  if(finished){
   points=correctCount*10+Math.floor(boost/10);
   const {data:completed,error:completeError}=await admin.rpc("complete_racing_attempt",{
    p_attempt_id:attempt.id,p_player_id:userData.user.id,p_expected_round:expectedRound,
    p_correct_count:correctCount,p_boost:boost,p_completed_at:now,
   });
   if(completeError)return reply({error:"Hasil balapan belum dapat disimpan. Coba lagi."},500);
   if(!completed)return reply({error:"Jawaban sudah diproses atau permainan berubah. Muat ulang permainan."},409);
  }else{
   const update={current_round:attempt.current_round+1,correct_count:correctCount,boost,question:nextQuestion,updated_at:now,question_started_at:now};
   const {data:changed,error:updateError}=await admin.from("racing_attempts").update(update).eq("id",attempt.id).eq("player_id",userData.user.id).eq("current_round",expectedRound).eq("status","active").select("id").maybeSingle();
   if(updateError||!changed)return reply({error:"Jawaban sudah diproses atau permainan berubah. Muat ulang permainan."},409);
  }
  return reply({correct:right,gain,correctCount,boost,finished,points,hint:q.hint,nextQuestion:finished||!nextQuestion?null:publicQuestion(nextQuestion,attempt.current_round+1)});
 }
 return reply({error:"Aksi tidak dikenal."},400);
});