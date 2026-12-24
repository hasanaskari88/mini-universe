import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { chunkPlayerIds } from "./leaderboard-query.mjs";

const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:Record<string,unknown>,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
type RacingResult={player_id:string;points:number;correctCount:number;totalQuestions:number;elapsedSeconds:number;completedAt:number};
function isBetter(candidate:RacingResult,current:RacingResult):boolean{return candidate.correctCount>current.correctCount||(candidate.correctCount===current.correctCount&&candidate.points>current.points)||(candidate.correctCount===current.correctCount&&candidate.points===current.points&&candidate.elapsedSeconds<current.elapsedSeconds)||(candidate.correctCount===current.correctCount&&candidate.points===current.points&&candidate.elapsedSeconds===current.elapsedSeconds&&candidate.completedAt<current.completedAt);}
async function readAllPages<T>(queryPage:(from:number,to:number)=>PromiseLike<{data:T[]|null;error:any}>):Promise<{data:T[]|null;error:any}>{
 const rows:T[]=[];
 for(let from=0;;from+=1000){const {data,error}=await queryPage(from,from+999);if(error)return{data:null,error};rows.push(...(data??[]));if(!data||data.length<1000)break;}
 return{data:rows,error:null};
}
async function readScopedPages<T>(playerIds:string[]|null,queryPage:(from:number,to:number,ids:string[]|null)=>PromiseLike<{data:T[]|null;error:any}>):Promise<{data:T[]|null;error:any}>{
 if(playerIds===null)return readAllPages((from,to)=>queryPage(from,to,null));
 const rows:T[]=[];
 for(const ids of chunkPlayerIds(playerIds,100)){
  for(let from=0;;from+=1000){
   const {data,error}=await queryPage(from,from+999,ids);
   if(error)return{data:null,error};
   rows.push(...(data??[]));
   if(!data||data.length<1000)break;
  }
 }
 return{data:rows,error:null};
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
 const {data:me,error:meError}=await admin.from("game_profiles").select("id,role,class_id").eq("id",userData.user.id).maybeSingle();
 if(meError||!me||!["player","admin"].includes(me.role))return reply({error:"Peringkat hanya tersedia untuk akun pemain dan admin."},403);
 let body:Record<string,unknown>;try{body=await req.json();}catch{return reply({error:"Permintaan tidak valid."},400);}
 const scope=body.scope==="class"||body.scope==="school"?body.scope:"global",mode=body.mode==="racing"?"racing":body.mode==="mission"?"mission":"overall";
 const {data:activeSeason,error:seasonError}=await admin.from("universe_seasons").select("id,name,starts_at").eq("status","active").maybeSingle();
 if(seasonError||!activeSeason)return reply({error:"Season aktif belum tersedia."},503);
 let profiles: {id:string;display_name:string;class_id:string|null;role:string}[]=[];
 let classes: {id:string;name:string;school_name:string}[]=[];
 let message="";
 if(scope==="global"){
  const [profileResult,classResult]=await Promise.all([
   readAllPages((from,to)=>admin.from("game_profiles").select("id,display_name,class_id,role").eq("role","player").order("id").range(from,to)),
   readAllPages((from,to)=>admin.from("game_classes").select("id,name,school_name").order("id").range(from,to)),
  ]);
  if(profileResult.error||classResult.error)return reply({error:"Data peringkat belum dapat dimuat."},500);
  profiles=profileResult.data??[];classes=classResult.data??[];
 }else{
  if(!me.class_id){message=scope==="class"?"Akunmu belum ditempatkan di kelas oleh pengelola.":"Kelas dan sekolah akunmu belum diatur oleh pengelola.";}
  else{
   const {data:ownClass,error:ownClassError}=await admin.from("game_classes").select("id,name,school_name").eq("id",me.class_id).maybeSingle();
   if(ownClassError)return reply({error:"Data kelas peringkat belum dapat dimuat."},500);
   if(!ownClass){message=scope==="class"?"Akunmu belum ditempatkan di kelas oleh pengelola.":"Kelas dan sekolah akunmu belum diatur oleh pengelola.";}
   else{
    const classResult=scope==="class"?{data:[ownClass],error:null}:await admin.from("game_classes").select("id,name,school_name").eq("school_name",ownClass.school_name).order("id");
    if(classResult.error)return reply({error:"Data kelas peringkat belum dapat dimuat."},500);
    classes=classResult.data??[];
    const classIds=classes.map(item=>item.id);
    if(classIds.length){
     const profileResult=await readAllPages((from,to)=>admin.from("game_profiles").select("id,display_name,class_id,role").eq("role","player").in("class_id",classIds).order("id").range(from,to));
     if(profileResult.error)return reply({error:"Data peringkat belum dapat dimuat."},500);
     profiles=profileResult.data??[];
    }
   }
  }
 }
 const classById=new Map(classes.map(item=>[item.id,item]));
 const myClass=me.class_id?classById.get(me.class_id):undefined;
 const filtered=profiles;
 const scopedPlayerIds=scope==="global"?null:filtered.map(player=>player.id);
 let allRanked:{id:string;displayName:string;className:string;schoolName:string;points:number;correctCount?:number;totalQuestions?:number;elapsedSeconds?:number}[];
 if(mode==="mission"){
  const recordResult=await readScopedPages(scopedPlayerIds,(from,to,ids)=>{
   let query=admin.from("misi_pulau_records").select("player_id,elapsed_ms,points_awarded,correct_count,total_questions,completed_at").eq("season_id",activeSeason.id);
   if(ids)query=query.in("player_id",ids);
   return query.order("elapsed_ms",{ascending:true}).range(from,to);
  });
  if(recordResult.error)return reply({error:"Rekor waktu Misi Pulau belum dapat dimuat."},500);
  const records=recordResult.data??[];
  const bestByPlayer=new Map<string,{elapsedSeconds:number;points:number;correctCount:number;totalQuestions:number;completedAt:number}>();
  for(const record of records){const candidate={elapsedSeconds:Number(record.elapsed_ms)/1000,points:Number(record.points_awarded)||0,correctCount:Number(record.correct_count)||0,totalQuestions:Number(record.total_questions)||20,completedAt:new Date(record.completed_at).getTime()};const current=bestByPlayer.get(record.player_id);if(!current||candidate.elapsedSeconds<current.elapsedSeconds||(candidate.elapsedSeconds===current.elapsedSeconds&&candidate.points>current.points))bestByPlayer.set(record.player_id,candidate);}
  allRanked=filtered.flatMap(player=>{const best=bestByPlayer.get(player.id);if(!best)return[];const cls=player.class_id?classById.get(player.class_id):undefined;return[{id:player.id,displayName:player.display_name,className:cls?.name??"Belum ada kelas",schoolName:cls?.school_name??"—",points:best.points,correctCount:best.correctCount,totalQuestions:best.totalQuestions,elapsedSeconds:best.elapsedSeconds}];}).sort((a,b)=>(a.elapsedSeconds??Number.POSITIVE_INFINITY)-(b.elapsedSeconds??Number.POSITIVE_INFINITY)||b.points-a.points||a.displayName.localeCompare(b.displayName,"id"));
  if(allRanked.length===0&&!message)message="Belum ada petualangan Misi Pulau yang selesai pada lingkup ini.";
 }else if(mode==="racing"){
  const attemptResult=await readScopedPages(scopedPlayerIds,(from,to,ids)=>{
   let query=admin.from("racing_attempts").select("player_id,correct_count,boost,elapsed_ms,created_at,completed_at,season_id").eq("season_id",activeSeason.id).eq("status","completed").in("attempt_type",["practice","race"]).not("completed_at","is",null);
   if(ids)query=query.in("player_id",ids);
   return query.order("completed_at",{ascending:true}).range(from,to);
  });
  if(attemptResult.error)return reply({error:"Hasil balapan belum dapat dimuat."},500);
  const attempts=attemptResult.data??[];
  const bestByPlayer=new Map<string,RacingResult>();
  for(const attempt of attempts){
   const completedAt=attempt.completed_at?new Date(attempt.completed_at).getTime():0,startedAt=new Date(attempt.created_at).getTime();
   if(!completedAt||!startedAt||completedAt<startedAt)continue;
   const candidate:RacingResult={player_id:attempt.player_id,correctCount:Number(attempt.correct_count)||0,points:(Number(attempt.correct_count)||0)*10+Math.floor((Number(attempt.boost)||0)/10),totalQuestions:5,elapsedSeconds:attempt.elapsed_ms!==null&&Number.isFinite(Number(attempt.elapsed_ms))?Math.max(0,Number(attempt.elapsed_ms)/1000):Math.max(0,(completedAt-startedAt)/1000),completedAt};
   const current=bestByPlayer.get(candidate.player_id);if(!current||isBetter(candidate,current))bestByPlayer.set(candidate.player_id,candidate);
  }
  allRanked=filtered.flatMap(player=>{const best=bestByPlayer.get(player.id);if(!best)return[];const cls=player.class_id?classById.get(player.class_id):undefined;return[{id:player.id,displayName:player.display_name,className:cls?.name??"Belum ada kelas",schoolName:cls?.school_name??"—",points:best.points,correctCount:best.correctCount,totalQuestions:best.totalQuestions,elapsedSeconds:best.elapsedSeconds}];}).sort((a,b)=>(b.correctCount??0)-(a.correctCount??0)||b.points-a.points||(a.elapsedSeconds??Number.POSITIVE_INFINITY)-(b.elapsedSeconds??Number.POSITIVE_INFINITY)||a.displayName.localeCompare(b.displayName,"id"));
  if(allRanked.length===0&&!message)message="Belum ada hasil balapan selesai pada lingkup ini.";
 }else{
  const totals=new Map<string,number>();
  const eventResult=await readScopedPages(scopedPlayerIds,(from,to,ids)=>{
   let query=admin.from("player_point_events").select("id,player_id,points_delta").eq("season_id",activeSeason.id);
   if(ids)query=query.in("player_id",ids);
   return query.order("id",{ascending:true}).range(from,to);
  });
  if(eventResult.error)return reply({error:"Riwayat poin belum dapat dimuat."},500);
  for(const event of eventResult.data??[])totals.set(event.player_id,(totals.get(event.player_id)??0)+event.points_delta);
  allRanked=filtered.map(player=>{const cls=player.class_id?classById.get(player.class_id):undefined;return{id:player.id,displayName:player.display_name,className:cls?.name??"Belum ada kelas",schoolName:cls?.school_name??"—",points:totals.get(player.id)??0};}).sort((a,b)=>b.points-a.points||a.displayName.localeCompare(b.displayName,"id"));
 }
 const myIndex=allRanked.findIndex(item=>item.id===me.id),ranked=allRanked.slice(0,100),entries=ranked.map(({id,...item},index)=>({rank:index+1,...item})),myEntry=myIndex>=0?allRanked[myIndex]:undefined;
 return reply({season:{id:activeSeason.id,name:activeSeason.name,startsAt:activeSeason.starts_at},scope,mode,scopeLabel:scope==="global"?"Global":scope==="class"?(myClass?.name??"Kelas"):(myClass?.school_name??"Sekolah"),entries,myRank:myIndex>=0?myIndex+1:null,myPoints:mode==="racing"||mode==="mission"?(myEntry?.points??0):(allRanked.find(item=>item.id===me.id)?.points??0),myElapsedSeconds:mode==="mission"?(myEntry?.elapsedSeconds??null):null,totalPlayers:allRanked.length,message});
});