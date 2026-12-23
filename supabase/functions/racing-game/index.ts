import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:Record<string,unknown>,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
type StoredQuestion={prompt:string;answer:number;choices:number[];hint:string;grade:number};
// Solo practice and room qualification intentionally share this five-question pipeline.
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
async function notifyRoomChanged(admin: any, roomId: string | null | undefined) {
 if(!roomId)return;
 const channel=admin.channel("racing-room:"+roomId,{config:{private:true,broadcast:{self:false}}});
 try { await channel.send({type:"broadcast",event:"room_changed",payload:{roomId}}); }
 catch { /* Room refresh is best-effort; the saved attempt remains authoritative. */ }
 finally { await admin.removeChannel(channel); }
}
async function syncRoomRaceStatus(admin: any, roomId: string) {
 const {data:room,error:roomError}=await admin.from("racing_rooms")
  .select("id,status,started_at").eq("id",roomId).maybeSingle();
 if(roomError||!room)return;
 let changed=false;
 if(room.status==="starting"&&room.started_at&&Date.parse(room.started_at)<=Date.now()){
  const {data}=await admin.from("racing_rooms").update({status:"racing",updated_at:new Date().toISOString()})
   .eq("id",roomId).eq("status","starting").select("id").maybeSingle();
  changed=Boolean(data);
 }
 const {count:memberCount}=await admin.from("racing_room_players")
  .select("player_id",{count:"exact",head:true}).eq("room_id",roomId);
 const {data:attempts}=await admin.from("racing_attempts")
  .select("status").eq("room_id",roomId).eq("attempt_type","race");
 if((memberCount||0)>=2&&attempts?.length===memberCount&&attempts.every((item:{status:string})=>["completed","failed"].includes(item.status))){
  const {data}=await admin.from("racing_rooms").update({status:"finished",updated_at:new Date().toISOString()})
   .eq("id",roomId).in("status",["starting","racing"]).select("id").maybeSingle();
  changed=changed||Boolean(data);
 }
 if(changed)await notifyRoomChanged(admin,roomId);
}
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
 if(body.action==="activate_room"){
  const roomId=typeof body.roomId==="string"?body.roomId:"";
  if(!/^[0-9a-f-]{36}$/i.test(roomId))return reply({error:"Room tidak valid."},400);
  const {data:room,error:roomError}=await admin.from("racing_rooms").select("id,status,started_at").eq("id",roomId).maybeSingle();
  if(roomError||!room)return reply({error:"Room tidak ditemukan."},404);
  const {data:member,error:memberError}=await admin.from("racing_room_players").select("player_id").eq("room_id",roomId).eq("player_id",userData.user.id).maybeSingle();
  if(memberError||!member)return reply({error:"Kamu bukan anggota room ini."},403);
  if(room.status==="racing")return reply({activated:true});
  if(room.status!=="starting"||!room.started_at||Date.parse(room.started_at)>Date.now())return reply({error:"Countdown belum selesai."},409);
  const {data:updated,error:updateError}=await admin.from("racing_rooms").update({status:"racing",updated_at:new Date().toISOString()}).eq("id",roomId).eq("status","starting").select("id").maybeSingle();
  if(updateError)return reply({error:"Status balapan belum dapat diperbarui."},500);
  if(updated)await notifyRoomChanged(admin,roomId);
  return reply({activated:true});
 }
 if(body.action==="start_room"){
  const roomId=typeof body.roomId==="string"?body.roomId:"";
  if(!/^[0-9a-f-]{36}$/i.test(roomId))return reply({error:"Room tidak valid."},400);
  const {data:room,error:roomError}=await admin.from("racing_rooms")
   .select("id,grade,status,expires_at,host_player_id,grid_mode,started_at").eq("id",roomId).maybeSingle();
  if(roomError||!room)return reply({error:"Room tidak ditemukan."},404);
  if(room.status==="waiting"&&room.host_player_id!==userData.user.id)return reply({error:"Hanya host yang dapat memulai balapan."},403);
  if(room.status!=="waiting"&&room.status!=="starting"&&room.status!=="racing")return reply({error:"Room belum siap dimulai."},409);
  const {data:ownMembership,error:ownMemberError}=await admin.from("racing_room_players").select("player_id").eq("room_id",roomId).eq("player_id",userData.user.id).maybeSingle();
  if(ownMemberError||!ownMembership)return reply({error:"Kamu bukan anggota room ini."},403);
  const {data:members,error:membersError}=await admin.from("racing_room_players")
   .select("player_id").eq("room_id",roomId);
  if(membersError||!members?.length)return reply({error:"Daftar pemain room belum dapat dimuat."},500);
  const questions:Record<string,StoredQuestion>={};
  for(const member of members)questions[member.player_id]=makeQuestion(room.grade);
  const {data:session,error:startError}=await admin.rpc("start_racing_room",{
   p_room_id:roomId,p_host_player_id:userData.user.id,p_questions:questions,
  });
  if(startError||!session)return reply({error:startError?.message?.includes("minimum_two_players")?"Minimal dua pemain diperlukan.":startError?.message?.includes("all_players_must_be_ready")?"Semua pemain harus siap sebelum balapan dimulai.":startError?.message?.includes("qualification_incomplete")?"Semua pemain harus menyelesaikan kualifikasi terlebih dahulu.":startError?.message?.includes("player_has_active_attempt")?"Ada pemain yang masih memiliki balapan aktif. Selesaikan atau keluar dahulu.":startError?.message?.includes("host_only")?"Hanya host yang dapat memulai balapan.":"Balapan room belum dapat dimulai."},409);
  const ownAttempt=(session.attempts||[]).find((entry:{playerId:string})=>entry.playerId===userData.user.id);
  if(!ownAttempt)return reply({error:"Attempt balapan belum tersedia. Muat ulang room."},500);
  await syncRoomRaceStatus(admin,roomId);
  await notifyRoomChanged(admin,roomId);
  return reply({roomId,attemptId:ownAttempt.attemptId,gridPosition:ownAttempt.gridPosition,startedAt:session.startedAt,status:session.status,grade:room.grade,attemptType:"race",question:publicQuestion(ownAttempt.question as StoredQuestion,Number(ownAttempt.currentRound||1)),correctCount:Number(ownAttempt.correctCount||0),boost:Number(ownAttempt.boost||0)});
 }
 if(body.action==="start"){
  const grade=Number(body.grade);if(![3,4,5,6].includes(grade))return reply({error:"Pilih kelas 3, 4, 5, atau 6."},400);
  const roomId=typeof body.roomId==="string"?body.roomId:"";
  let attemptType="practice";
  if(roomId){
   if(!/^[0-9a-f-]{36}$/i.test(roomId))return reply({error:"Room tidak valid."},400);
   const {data:room,error:roomError}=await admin.from("racing_rooms")
    .select("id,grade,status,expires_at").eq("id",roomId).maybeSingle();
   if(roomError||!room)return reply({error:"Room tidak ditemukan."},404);
   if(room.status!=="waiting"||Date.parse(room.expires_at)<=Date.now())return reply({error:"Room belum menerima kualifikasi."},409);
   if(room.grade!==grade)return reply({error:"Pilih kelas yang sama dengan room."},409);
   const {data:membership,error:memberError}=await admin.from("racing_room_players")
    .select("player_id").eq("room_id",roomId).eq("player_id",userData.user.id).maybeSingle();
   if(memberError||!membership)return reply({error:"Kamu bukan anggota room ini."},403);
   const {data:prior,error:priorError}=await admin.from("racing_attempts")
    .select("id").eq("room_id",roomId).eq("player_id",userData.user.id)
    .eq("attempt_type","qualification").limit(1).maybeSingle();
   if(priorError)return reply({error:"Riwayat kualifikasi belum dapat diperiksa."},500);
   if(prior)return reply({error:"Kualifikasi room hanya dapat dilakukan satu kali."},409);
   attemptType="qualification";
  }
  const {data:activeAttempt,error:activeError}=await admin.from("racing_attempts")
   .select("id").eq("player_id",userData.user.id).eq("status","active").limit(1).maybeSingle();
  if(activeError)return reply({error:"Status balapan sebelumnya belum dapat diperiksa."},500);
  if(activeAttempt)return reply({error:"Masih ada balapan aktif. Selesaikan dahulu sebelum memulai yang baru."},409);
  const now=new Date().toISOString();
  const question=makeQuestion(grade);
  const attemptRow:Record<string,unknown>={player_id:userData.user.id,question,current_round:1,correct_count:0,boost:0,question_started_at:now,attempt_type:attemptType};
  if(roomId)attemptRow.room_id=roomId;
  const {data:attempt,error}=await admin.from("racing_attempts")
   .insert(attemptRow)
   .select("id").single();
  if(error||!attempt){
   if(error?.code==="23505")return reply({error:"Kualifikasi room sudah pernah digunakan."},409);
   return reply({error:"Belum dapat memulai petualangan. Coba lagi."},500);
  }
  return reply({attemptId:attempt.id,grade,attemptType,roomId:roomId||null,question:publicQuestion(question,1)});
 }
 if(body.action==="fail"){
  const attemptId=typeof body.attemptId==="string"?body.attemptId:"";
  if(!/^[0-9a-f-]{36}$/i.test(attemptId))return reply({error:"Petualangan tidak valid."},400);
  const now=new Date().toISOString();
  const {data:failed,error:failError}=await admin.from("racing_attempts").update({status:"failed",completed_at:now,updated_at:now}).eq("id",attemptId).eq("player_id",userData.user.id).eq("status","active").select("id,room_id,attempt_type,created_at").maybeSingle();
  if(failError)return reply({error:"Status petualangan belum dapat disimpan."},500);
  if(failed?.created_at){
   const elapsedMs=Math.max(0,Date.now()-Date.parse(failed.created_at));
   const {error:elapsedError}=await admin.from("racing_attempts").update({elapsed_ms:elapsedMs}).eq("id",attemptId).eq("player_id",userData.user.id);
   if(elapsedError)return reply({error:"Durasi petualangan belum dapat disimpan."},500);
  }
  if(failed?.room_id){
   if(failed.attempt_type==="race")await syncRoomRaceStatus(admin,failed.room_id);
   else await notifyRoomChanged(admin,failed.room_id);
  }
  return reply({failed:Boolean(failed)});
 }
 if(body.action==="answer"){
  const attemptId=typeof body.attemptId==="string"?body.attemptId:"",choice=Number(body.choice),expectedRound=Number(body.round);
  if(!/^[0-9a-f-]{36}$/i.test(attemptId)||!Number.isInteger(choice)||!Number.isInteger(expectedRound))return reply({error:"Jawaban tidak valid."},400);
  const {data:attempt,error}=await admin.from("racing_attempts").select("id,player_id,room_id,attempt_type,current_round,correct_count,boost,question,status,updated_at,question_started_at").eq("id",attemptId).eq("player_id",userData.user.id).maybeSingle();
  if(error||!attempt||attempt.status!=="active")return reply({error:"Petualangan tidak ditemukan atau sudah selesai."},404);
  if(attempt.current_round!==expectedRound)return reply({error:"Jawaban ronde ini sudah dikirim. Lanjutkan ke soal berikutnya."},409);
  const q=attempt.question as StoredQuestion;
  if(!Array.isArray(q.choices)||!q.choices.includes(choice))return reply({error:"Pilihan jawaban tidak tersedia pada soal ini."},400);
  const right=choice===q.answer,elapsed=Math.max(0,(Date.now()-new Date(attempt.question_started_at).getTime())/1000);
  const gain=right?Math.max(8,Math.round(24-Math.min(elapsed,8)*2)):0,correctCount=attempt.correct_count+(right?1:0),boost=Math.min(100,attempt.boost+gain),finished=attempt.current_round>=TOTAL;
  const nextQuestion=finished?null:makeQuestion(q.grade),now=new Date().toISOString();
  let points:number|null=null;
  if(finished){
   points=attempt.attempt_type==="qualification"?0:correctCount*10+Math.floor(boost/10);
   const {data:completed,error:completeError}=await admin.rpc("complete_racing_attempt",{
    p_attempt_id:attempt.id,p_player_id:userData.user.id,p_expected_round:expectedRound,
    p_correct_count:correctCount,p_boost:boost,p_completed_at:now,
   });
   if(completeError)return reply({error:"Hasil balapan belum dapat disimpan. Coba lagi."},500);
   if(!completed)return reply({error:"Jawaban sudah diproses atau permainan berubah. Muat ulang permainan."},409);
   if(attempt.room_id){
    if(attempt.attempt_type==="race")await syncRoomRaceStatus(admin,attempt.room_id);
    else await notifyRoomChanged(admin,attempt.room_id);
   }
  }else{
   const update={current_round:attempt.current_round+1,correct_count:correctCount,boost,question:nextQuestion,updated_at:now,question_started_at:now};
   const {data:changed,error:updateError}=await admin.from("racing_attempts").update(update).eq("id",attempt.id).eq("player_id",userData.user.id).eq("current_round",expectedRound).eq("status","active").select("id").maybeSingle();
   if(updateError||!changed)return reply({error:"Jawaban sudah diproses atau permainan berubah. Muat ulang permainan."},409);
  }
  return reply({correct:right,gain,correctCount,boost,finished,points,hint:q.hint,nextQuestion:finished||!nextQuestion?null:publicQuestion(nextQuestion,attempt.current_round+1)});
 }
 return reply({error:"Aksi tidak dikenal."},400);
});