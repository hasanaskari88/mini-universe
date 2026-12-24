import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { mapGameHistory, mapRaceHistory, pageActivityHistory } from "./activity-history.mjs";
import { buildSeasonStats, normalizePlayerListPage, sumPlayerPoints } from "./admin-player-list.mjs";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:Record<string,unknown>,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const makePassword=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]%100000000).padStart(8,"0");
const makeUniquePassword=(used:Set<string>)=>{let pin="";do{pin=makePassword()}while(used.has(pin));used.add(pin);return pin};
const validCode=(v:unknown)=>typeof v==="string"&&/^[a-z0-9_]{3,20}$/.test(v.trim().toLowerCase());
const validId=(v:unknown)=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v);
async function readAllPages<T>(queryPage:(from:number,to:number)=>PromiseLike<{data:T[]|null;error:any}>):Promise<{data:T[]|null;error:any}>{
 const rows:T[]=[];
 for(let from=0;;from+=1000){const {data,error}=await queryPage(from,from+999);if(error)return{data:null,error};rows.push(...(data??[]));if(!data||data.length<1000)break;}
 return{data:rows,error:null};
}
async function readFirstRows<T>(queryPage:(from:number,to:number)=>PromiseLike<{data:T[]|null;error:any;count?:number|null}>,limit:number):Promise<{data:T[];error:any;count:number}>{
 const rows:T[]=[];let count=0;
 for(let from=0;from<limit;from+=1000){
  const to=Math.min(limit-1,from+999),result=await queryPage(from,to);
  if(result.error)return{data:[],error:result.error,count:0};
  if(from===0)count=result.count??0;
  rows.push(...(result.data??[]));
  if(!result.data||result.data.length<to-from+1)break;
 }
 return{data:rows,error:null,count};
}
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply({error:"Metode tidak diizinkan."},405);
 const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),header=req.headers.get("Authorization");
 if(!url||!anon||!service||!header)return reply({error:"Konfigurasi layanan belum lengkap."},500);
 const token=header.toLowerCase().startsWith("bearer ")?header.slice(7).trim():header.trim();
 if(!token)return reply({error:"Sesi login tidak ditemukan. Silakan masuk kembali."},401);
 const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:userData,error:userError}=await auth.auth.getUser(token);
 if(userError||!userData.user)return reply({error:"Sesi login tidak valid atau sudah berakhir. Silakan masuk kembali."},401);
 const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:profile,error:profileError}=await admin.from("game_profiles").select("role").eq("id",userData.user.id).maybeSingle();
 if(profileError||profile?.role!=="admin")return reply({error:"Akses khusus pengelola."},403);
 let body:Record<string,unknown>;try{body=await req.json()}catch{return reply({error:"Data permintaan tidak valid."},400)}

 if(body.action==="room-list"){
  const page=Math.max(0,Math.min(1000,Number.isInteger(body.page)?Number(body.page):0));
  const status=typeof body.status==="string"?body.status:"all";
  const allowedStatuses=["all","waiting","starting","racing","finished","cancelled"];
  if(!allowedStatuses.includes(status))return reply({error:"Filter status room tidak valid."},400);
  let roomQuery=admin.from("racing_rooms")
   .select("id,room_code,host_player_id,grade,max_players,status,created_at,updated_at,expires_at,started_at",{count:"exact"})
   .order("created_at",{ascending:false}).order("id",{ascending:false})
   .range(page*50,page*50+49);
  if(status!=="all")roomQuery=roomQuery.eq("status",status);
  const {data:rooms,error:roomError,count}=await roomQuery;
  if(roomError)return reply({error:"Daftar room belum dapat dimuat."},500);
  const roomIds=(rooms??[]).map(room=>room.id);
  if(!roomIds.length)return reply({rooms:[],total:count??0,page,pageSize:50});
  const {data:members,error:memberError}=await admin.from("racing_room_players")
   .select("room_id,player_id,is_ready,joined_at").in("room_id",roomIds)
   .order("joined_at",{ascending:true});
  if(memberError)return reply({error:"Daftar pemain room belum dapat dimuat."},500);
  const {data:attempts,error:attemptError}=await admin.from("racing_attempts")
   .select("room_id,player_id,status,attempt_type,correct_count")
   .in("room_id",roomIds).eq("attempt_type","race");
  if(attemptError)return reply({error:"Ringkasan balapan room belum dapat dimuat."},500);
  const profileIds=[...new Set([...(rooms??[]).map(room=>room.host_player_id),...(members??[]).map(member=>member.player_id)])];
  const {data:profiles,error:profileReadError}=profileIds.length
   ?await admin.from("game_profiles").select("id,username,display_name").in("id",profileIds)
   :{data:[],error:null};
  if(profileReadError)return reply({error:"Profil pemain room belum dapat dimuat."},500);
  const byId=new Map((profiles??[]).map(profile=>[profile.id,profile]));
  return reply({
   rooms:(rooms??[]).map(room=>({
    ...room,
    host:byId.get(room.host_player_id)?.display_name??"Pengelola tidak ditemukan",
    players:(members??[]).filter(member=>member.room_id===room.id).map(member=>({
     id:member.player_id,
     name:byId.get(member.player_id)?.display_name??"Pemain",
     username:byId.get(member.player_id)?.username??"",
     ready:member.is_ready
    })),
    raceAttempts:(attempts??[]).filter(attempt=>attempt.room_id===room.id).length,
    activeAttempts:(attempts??[]).filter(attempt=>attempt.room_id===room.id&&attempt.status==="active").length
   })),
   total:count??0,page,pageSize:50
  });
 }

 if(body.action==="room-force-close"){
  const roomId=typeof body.roomId==="string"?body.roomId:"";
  const reason=typeof body.reason==="string"?body.reason.trim().slice(0,300):"";
  if(!validId(roomId))return reply({error:"ID room tidak valid."},400);
  const {data:result,error}=await admin.rpc("force_close_racing_room",{
   p_room_id:roomId,p_actor_player_id:userData.user.id,p_reason:reason||null
  });
  if(error)return reply({error:error.message?.includes("admin_only")?"Aksi ini khusus administrator.":"Room belum berhasil ditutup. Coba segarkan lalu periksa statusnya."},500);
  const status=String(result);
  if(status==="not_found")return reply({error:"Room tidak ditemukan."},404);
  if(status==="finished")return reply({error:"Balapan sudah selesai. Riwayatnya tetap dipertahankan."},409);
  if(status==="cancelled")return reply({ok:true,status,message:"Room sudah ditutup sebelumnya."});
  if(status!=="closed")return reply({error:"Status penutupan room belum dapat dipastikan."},409);
  return reply({ok:true,status,message:"Room berhasil ditutup. Attempt aktif ditandai gagal; riwayat dan poin tetap tersimpan."});
 }

 if(body.action==="game-list"){
  const {data:games,error}=await admin.from("universe_games")
   .select("id,slug,title,description,launch_path,icon,is_active,sort_order,points_per_correct,question_pack,created_at,updated_at")
   .order("sort_order",{ascending:true}).order("title",{ascending:true});
  if(error)return reply({error:"Katalog game belum dapat dimuat."},500);
  return reply({games:(games??[]).map(game=>({...game,questionCount:Array.isArray(game.question_pack)?game.question_pack.length:0}))});
 }
 if(body.action==="game-save"){
  const slug=typeof body.slug==="string"?body.slug.trim():"";
  const title=typeof body.title==="string"?body.title.trim():"";
  const description=typeof body.description==="string"?body.description.trim():"";
  const launchPath=typeof body.launchPath==="string"?body.launchPath.trim():"";
  const icon=typeof body.icon==="string"?body.icon.trim():"🎮";
  const sortOrder=Number.isInteger(body.sortOrder)?Number(body.sortOrder):100;
  const pointsPerCorrect=Number.isInteger(body.pointsPerCorrect)?Number(body.pointsPerCorrect):10;
  const isActive=body.isActive!==false;
  const questionPack=body.questionPack;
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))return reply({error:"ID game harus berupa huruf kecil, angka, dan tanda hubung."},400);
  if(title.length<2||title.length>80||description.length>240||!launchPath.startsWith("/games/")||icon.length>12)return reply({error:"Identitas atau deskripsi game tidak valid."},400);
  if(sortOrder<0||sortOrder>10000||pointsPerCorrect<0||pointsPerCorrect>100)return reply({error:"Urutan atau nilai poin game tidak valid."},400);
  if(!Array.isArray(questionPack)||questionPack.length<1||questionPack.length>20)return reply({error:"Bank soal harus berisi 1–20 soal."},400);
  const validQuestions=questionPack.every((q:unknown)=>{
   if(!q||typeof q!=="object")return false;
   const item=q as Record<string,unknown>;
   return typeof item.prompt==="string"&&item.prompt.trim().length>0&&item.prompt.length<=500
    &&Array.isArray(item.options)&&item.options.length>=2&&item.options.length<=6
    &&item.options.every((option:unknown)=>typeof option==="string"&&option.trim().length>0&&option.length<=160)
    &&Number.isInteger(item.answerIndex)&&Number(item.answerIndex)>=0&&Number(item.answerIndex)<item.options.length
    &&typeof item.explanation==="string"&&item.explanation.length<=500;
  });
  if(!validQuestions)return reply({error:"Isi bank soal, pilihan, kunci, atau penjelasan belum valid."},400);
  const {data:game,error}=await admin.from("universe_games").upsert({
   slug,title,description,launch_path:launchPath,icon,is_active:isActive,sort_order:sortOrder,
   points_per_correct:pointsPerCorrect,question_pack:questionPack,updated_at:new Date().toISOString()
  },{onConflict:"slug"}).select("id,slug,title,description,launch_path,icon,is_active,sort_order,points_per_correct,question_pack,updated_at").single();
  if(error||!game)return reply({error:"Perubahan katalog game belum dapat disimpan."},500);
  return reply({ok:true,game,message:"Katalog game berhasil diperbarui. Sesi yang sedang berjalan tetap memakai bank soal saat dimulai."});
 }
 if(body.action==="season-list"){
  const {data:seasons,error:seasonError}=await admin.from("universe_seasons")
   .select("id,name,status,starts_at,ends_at,created_at")
   .order("starts_at",{ascending:false}).limit(30);
  if(seasonError)return reply({error:"Riwayat season belum dapat dimuat."},500);
  const seasonIds=(seasons??[]).map(season=>season.id);
  const [eventResult,attemptResult]=seasonIds.length?await Promise.all([
   readAllPages((from,to)=>admin.from("player_point_events")
    .select("season_id,player_id,points_delta,activity_type").in("season_id",seasonIds)
    .order("created_at",{ascending:true}).order("id",{ascending:true}).range(from,to)),
   readAllPages((from,to)=>admin.from("racing_attempts")
    .select("season_id,player_id,status").in("season_id",seasonIds)
    .order("created_at",{ascending:true}).order("id",{ascending:true}).range(from,to))
  ]):[{data:[],error:null},{data:[],error:null}];
  if(eventResult.error||attemptResult.error)return reply({error:"Riwayat season belum dapat dimuat."},500);
  const stats=buildSeasonStats(seasons,eventResult.data,attemptResult.data);
  return reply({seasons:(seasons??[]).map(season=>({...season,points:stats.get(season.id)?.points??0,pointEvents:stats.get(season.id)?.pointEvents??0,players:stats.get(season.id)?.players.size??0,games:stats.get(season.id)?.games??0,completedGames:stats.get(season.id)?.completedGames??0}))});
 }
 if(body.action==="season-create"){
  const name=typeof body.name==="string"?body.name.trim():"";
  if(name.length<2||name.length>60)return reply({error:"Nama season harus 2–60 karakter."},400);
  const {data:season,error}=await admin.rpc("admin_start_universe_season",{p_name:name,p_actor_id:userData.user.id});
  if(error){
   const message=error.message??"";
   if(message.includes("season_name_already_used"))return reply({error:"Nama season sudah pernah digunakan. Pilih nama yang berbeda."},409);
   if(message.includes("invalid_season_name"))return reply({error:"Nama season harus 2–60 karakter."},400);
   return reply({error:"Season baru belum berhasil dimulai."},500);
  }
  return reply({ok:true,season,message:"Season baru aktif. Season sebelumnya tersimpan sebagai arsip."});
 }
 if(body.action==="activity-history"){
  const page=Math.max(0,Math.min(1000,Number.isInteger(body.historyPage)?Number(body.historyPage):0));
  const pageSize=20,sort=["newest","oldest","score"].includes(String(body.historySort))?String(body.historySort):"newest";
  const requestedStatus=["all","completed","failed","active"].includes(String(body.historyStatus))?String(body.historyStatus):"all";
  const requestedType=["all","race","practice","game"].includes(String(body.historyType))?String(body.historyType):"all";
  const search=typeof body.historySearch==="string"?body.historySearch.trim().slice(0,80):"";
  let playerIds:string[]|null=null;
  if(search){
   const pattern="%"+search.replace(/[\\%_]/g,"\\$&")+"%";
   const [byCode,byName,matchingClasses]=await Promise.all([
    admin.from("game_profiles").select("id").eq("role","player").ilike("username",pattern),
    admin.from("game_profiles").select("id").eq("role","player").ilike("display_name",pattern),
    admin.from("game_classes").select("id").ilike("name",pattern)
   ]);
   if(byCode.error||byName.error||matchingClasses.error)return reply({error:"Filter peserta belum dapat diterapkan."},500);
   const classIds=(matchingClasses.data??[]).map(item=>item.id);
   const byClass=classIds.length?await admin.from("game_profiles").select("id").eq("role","player").in("class_id",classIds):{data:[],error:null};
   if(byClass.error)return reply({error:"Filter kelas belum dapat diterapkan."},500);
   playerIds=[...new Set([...(byCode.data??[]),...(byName.data??[]),...(byClass.data??[])].map(item=>item.id))];
   if(!playerIds.length)return reply({historyAttempts:[],historyTotal:0,historyPage:page,historyPageSize:pageSize});
  }
  const includeRace=requestedType!=="game";
  const includeGames=requestedType!=="race"&&requestedType!=="practice"&&(requestedStatus==="all"||requestedStatus==="completed");
  const limit=(page+1)*pageSize;
  let raceRows:any[]=[];
  let raceTotal=0;
  if(includeRace){
   const makeRaceQuery=()=>{
    let query=admin.from("racing_attempts").select("id,player_id,attempt_type,status,correct_count,boost,elapsed_ms,created_at,completed_at",{count:"exact"});
    if(requestedType==="race"||requestedType==="practice")query=query.eq("attempt_type",requestedType);
    if(requestedStatus!=="all")query=query.eq("status",requestedStatus);
    if(playerIds)query=query.in("player_id",playerIds);
    return query;
   };
   if(sort==="score"){
    const result=await readAllPages((from,to)=>makeRaceQuery().order("correct_count",{ascending:false}).order("created_at",{ascending:false}).order("id",{ascending:false}).range(from,to));
    if(result.error)return reply({error:"Riwayat balapan belum dapat dimuat."},500);
    raceRows=result.data??[];raceTotal=raceRows.length;
   }else{
    const result=await readFirstRows((from,to)=>makeRaceQuery().order("created_at",{ascending:sort==="oldest"}).order("id",{ascending:sort==="oldest"}).range(from,to),limit);
    if(result.error)return reply({error:"Riwayat balapan belum dapat dimuat."},500);
    raceRows=result.data??[];raceTotal=result.count??0;
   }
  }
  let gameRows:any[]=[];
  let gameTotal=0;
  if(includeGames){
   const makeGameQuery=()=>{
    let query=admin.from("player_point_events").select("id,player_id,points_delta,activity_type,reason,created_at",{count:"exact"}).eq("activity_type","universe_game");
    if(playerIds)query=query.in("player_id",playerIds);
    return query;
   };
   if(sort==="score"){
    const result=await readAllPages((from,to)=>makeGameQuery().order("created_at",{ascending:false}).order("id",{ascending:false}).range(from,to));
    if(result.error)return reply({error:"Riwayat game Universe belum dapat dimuat."},500);
    gameRows=result.data??[];gameTotal=gameRows.length;
   }else{
    const result=await readFirstRows((from,to)=>makeGameQuery().order("created_at",{ascending:sort==="oldest"}).order("id",{ascending:sort==="oldest"}).range(from,to),limit);
    if(result.error)return reply({error:"Riwayat game Universe belum dapat dimuat."},500);
    gameRows=result.data??[];gameTotal=result.count??0;
   }
  }
  const playerIdsForRows=[...new Set([...raceRows,...gameRows].map(row=>row.player_id))];
  const {data:profiles,error:profileError}=playerIdsForRows.length
   ?await admin.from("game_profiles").select("id,username,display_name,class:game_classes(name,school_name)").in("id",playerIdsForRows)
   :{data:[],error:null};
  if(profileError)return reply({error:"Profil riwayat belum dapat dimuat."},500);
  const profileById=new Map((profiles??[]).map(profile=>[profile.id,profile]));
  const history=[
   ...raceRows.map(row=>{const p=profileById.get(row.player_id);return mapRaceHistory(row,p,p?.class??undefined);}),
   ...gameRows.map(row=>{const p=profileById.get(row.player_id);return mapGameHistory(row,p,p?.class??undefined);})
  ];
  const result=pageActivityHistory(history,page,pageSize,sort);
  return reply({historyAttempts:result.items,historyTotal:raceTotal+gameTotal,historyPage:result.page,historyPageSize:result.pageSize});
 }
 if(body.action==="activity-summary"){
  const [profileResult,classResult]=await Promise.all([
   readAllPages((from,to)=>admin.from("game_profiles").select("id,username,display_name,class_id,created_at").eq("role","player").order("display_name").order("id").range(from,to)),
   readAllPages((from,to)=>admin.from("game_classes").select("id,name,school_name").order("school_name").order("name").order("id").range(from,to))
  ]);
  if(profileResult.error||classResult.error)return reply({error:"Rekap aktivitas belum dapat dimuat."},500);
  const profiles=profileResult.data??[],classes=classResult.data??[];
  const attempts: {id:string;player_id:string;attempt_type:string;status:string;correct_count:number;boost:number;elapsed_ms:number|null;created_at:string;completed_at:string|null}[]=[];
  for(let from=0;;from+=1000){const {data:page,error}=await admin.from("racing_attempts").select("id,player_id,attempt_type,status,correct_count,boost,elapsed_ms,created_at,completed_at").order("created_at",{ascending:false}).order("id",{ascending:false}).range(from,from+999);if(error)return reply({error:"Riwayat permainan belum dapat dimuat."},500);attempts.push(...(page??[]));if(!page||page.length<1000)break;}
  const events:{id:string;player_id:string;points_delta:number;activity_type:string;reason:string;created_at:string}[]=[];
  for(let from=0;;from+=1000){const {data,error}=await admin.from("player_point_events").select("id,player_id,points_delta,activity_type,reason,created_at").order("created_at",{ascending:true}).order("id",{ascending:true}).range(from,from+999);if(error)return reply({error:"Rekap poin belum dapat dimuat."},500);events.push(...(data??[]));if(!data||data.length<1000)break;}
  const classById=new Map((classes??[]).map(item=>[item.id,item]));
  const statsByPlayer=new Map<string,{points:number;attempts:number;completed:number;lastActive:string|null}>();
  for(const event of events){const s=statsByPlayer.get(event.player_id)??{points:0,attempts:0,completed:0,lastActive:null};s.points+=Number(event.points_delta)||0;if(event.activity_type==="universe_game"){s.attempts++;s.completed++;}if(!s.lastActive||new Date(event.created_at).getTime()>new Date(s.lastActive).getTime())s.lastActive=event.created_at;statsByPlayer.set(event.player_id,s);}
  for(const attempt of attempts??[]){const s=statsByPlayer.get(attempt.player_id)??{points:0,attempts:0,completed:0,lastActive:null};s.attempts++;if(attempt.status==="completed")s.completed++;const active=attempt.completed_at??attempt.created_at;if(!s.lastActive||new Date(active).getTime()>new Date(s.lastActive).getTime())s.lastActive=active;statsByPlayer.set(attempt.player_id,s);}
  const players=(profiles??[]).map(p=>{const c=p.class_id?classById.get(p.class_id):undefined,s=statsByPlayer.get(p.id)??{points:0,attempts:0,completed:0,lastActive:null};return{id:p.id,username:p.username,display_name:p.display_name,class_name:c?.name??"Belum masuk kelas",school_name:c?.school_name??"Belum ditentukan",points_total:s.points,attempts_total:s.attempts,completed_total:s.completed,last_active:s.lastActive,created_at:p.created_at};}).sort((a,b)=>b.points_total-a.points_total||b.completed_total-a.completed_total||a.display_name.localeCompare(b.display_name,"id"));
  const classTotals=new Map<string,{class_name:string;school_name:string;players:number;points:number}>(),schoolTotals=new Map<string,{school_name:string;players:number;points:number}>();
  for(const p of players){if(p.school_name!=="Belum ditentukan"){const s=schoolTotals.get(p.school_name)??{school_name:p.school_name,players:0,points:0};s.players++;s.points+=p.points_total;schoolTotals.set(p.school_name,s);}if(p.class_name!=="Belum masuk kelas"){const k=p.school_name+"::"+p.class_name,c=classTotals.get(k)??{class_name:p.class_name,school_name:p.school_name,players:0,points:0};c.players++;c.points+=p.points_total;classTotals.set(k,c);}}
  const profileById=new Map((profiles??[]).map(p=>[p.id,p]));
  const raceHistory=(attempts??[]).map(a=>{const p=profileById.get(a.player_id),c=p?.class_id?classById.get(p.class_id):undefined;return mapRaceHistory(a,p,c);});
  const casualHistory=events.filter(event=>event.activity_type==="universe_game").map(event=>{const p=profileById.get(event.player_id),c=p?.class_id?classById.get(p.class_id):undefined;return mapGameHistory(event,p,c);});
  const allHistory=[...raceHistory,...casualHistory].sort((a,b)=>new Date(b.created_at).getTime()-new Date(a.created_at).getTime());
  const historySearch=typeof body.historySearch==="string"?body.historySearch.trim().toLocaleLowerCase("id"): "";
  const historyStatus=typeof body.historyStatus==="string"?body.historyStatus:"all";
  const historyType=typeof body.historyType==="string"?body.historyType:"all";
  const historySort=typeof body.historySort==="string"?body.historySort:"newest";
  const historyPage=Math.max(0,Math.min(100000,Number.isInteger(body.historyPage)?Number(body.historyPage):0));
  const filteredHistory=allHistory.filter(a=>(historyStatus==="all"||a.status===historyStatus)&&(historyType==="all"||a.attempt_type===historyType)&&(!historySearch||[a.username,a.display_name,a.class_name].some(v=>v.toLocaleLowerCase("id").includes(historySearch))));
  filteredHistory.sort((a,b)=>historySort==="oldest"?new Date(a.created_at).getTime()-new Date(b.created_at).getTime():historySort==="score"?b.correct_count-a.correct_count||new Date(b.created_at).getTime()-new Date(a.created_at).getTime():new Date(b.created_at).getTime()-new Date(a.created_at).getTime());
  const historyTotal=filteredHistory.length,historyPageSize=20;
  const historyAttempts=filteredHistory.slice(historyPage*historyPageSize,(historyPage+1)*historyPageSize);
  const latest=allHistory.slice(0,40);
  const cutoff=Date.now()-7*24*60*60*1000,active=players.filter(p=>p.last_active&&new Date(p.last_active).getTime()>=cutoff).length;
  return reply({stats:{players:players.length,classes:(classes??[]).length,attempts:allHistory.length,completedAttempts:allHistory.filter(a=>a.status==="completed").length,activePlayers7d:active},players,classStandings:[...classTotals.values()].sort((a,b)=>b.points-a.points),schoolStandings:[...schoolTotals.values()].sort((a,b)=>b.points-a.points),recentAttempts:latest,historyAttempts,historyTotal,historyPage,historyPageSize});
 }

 if(body.action==="racing-question-list"){
  const {data:game,error}=await admin.from("universe_games").select("question_pack").eq("slug","grisan-circuit").maybeSingle();
  if(error||!game||!Array.isArray(game.question_pack))return reply({error:"Bank soal Grisan Circuit belum tersedia."},404);
  return reply({questionPack:game.question_pack,questionCount:game.question_pack.length});
 }
 if(body.action==="racing-question-save"){
  const pack=body.questionPack;
  if(!Array.isArray(pack)||pack.length<5||pack.length>20)return reply({error:"Bank soal harus berisi 5–20 soal."},400);
  const valid=pack.every((raw:unknown)=>{
   if(!raw||typeof raw!=="object")return false;
   const q=raw as Record<string,unknown>,options=Array.isArray(q.options)?q.options:[];
   return typeof q.prompt==="string"&&q.prompt.trim().length>=5&&q.prompt.length<=180
    &&options.length===4&&options.every((value:unknown)=>typeof value==="string"&&/^\\d{1,3}$/.test(value.trim())&&Number(value)>=0&&Number(value)<=100)
    &&new Set(options.map((value:unknown)=>String(value).trim())).size===4
    &&Number.isInteger(q.answerIndex)&&Number(q.answerIndex)>=0&&Number(q.answerIndex)<=3
    &&typeof q.explanation==="string"&&q.explanation.length<=300;
  });
  if(!valid)return reply({error:"Periksa pertanyaan, empat pilihan angka unik (0–100), kunci jawaban, dan penjelasan."},400);
  const {data:updated,error}=await admin.from("universe_games").update({question_pack:pack,updated_at:new Date().toISOString()})
   .eq("slug","grisan-circuit").select("slug").maybeSingle();
  if(error||!updated)return reply({error:"Bank soal belum berhasil disimpan."},500);
  return reply({ok:true,message:"Bank soal Grisan Circuit berhasil disimpan. Percobaan baru akan memakai pilihan acak terbaru."});
 }
 if(body.action==="question-list"){
  const [{data:packages,error:packageError},{data:questionRows,error:questionError},{data:runs,error:runError},{data:assignments,error:assignmentError}]=await Promise.all([
   admin.from("universe_question_packages").select("id,source_package_id,title,subtest,activity_type,target_mode,show_results,source_published_at,content_hash,is_active,synced_at").eq("source_key","tka-platform").order("title"),
   admin.from("universe_questions").select("package_id").eq("is_active",true).range(0,4999),
   admin.from("universe_question_sync_runs").select("id,status,package_count,question_count,content_hash,message,started_at,finished_at").eq("source_key","tka-platform").order("finished_at",{ascending:false}).limit(5),
   admin.from("universe_game_question_assignments").select("game_id,package_id,updated_at").order("game_id")
  ]);
  if(packageError||questionError||runError||assignmentError)return reply({error:"Data bank soal belum dapat dimuat."},500);
  const counts=new Map<string,number>();for(const row of questionRows??[])counts.set(row.package_id,(counts.get(row.package_id)??0)+1);
  return reply({packages:(packages??[]).map(p=>({...p,question_count:counts.get(p.id)??0})),runs:runs??[],assignments:assignments??[],configured:Boolean(Deno.env.get("TKA_QUESTION_SYNC_URL")&&Deno.env.get("TKA_QUESTION_SYNC_TOKEN"))});
 }
 if(body.action==="set-game-package"){
  const gameId=typeof body.gameId==="string"?body.gameId.trim().toLowerCase():"",packageId=typeof body.packageId==="string"?body.packageId:"";
  if(!/^[a-z0-9-]{2,50}$/.test(gameId))return reply({error:"ID permainan tidak valid."},400);
  if(!validId(packageId))return reply({error:"Pilih paket soal yang valid."},400);
  const {data:questionPackage,error:packageError}=await admin.from("universe_question_packages").select("id").eq("id",packageId).eq("source_key","tka-platform").eq("is_active",true).maybeSingle();
  if(packageError||!questionPackage)return reply({error:"Paket soal tidak ditemukan atau belum aktif."},404);
  const {error}=await admin.from("universe_game_question_assignments").upsert({game_id:gameId,package_id:packageId,updated_at:new Date().toISOString()},{onConflict:"game_id"});
  if(error)return reply({error:"Paket soal belum berhasil dipasangkan ke permainan."},500);
  return reply({ok:true,message:"Paket soal berhasil dipasangkan ke permainan."});
 }
 if(body.action==="question-sync"){
  const syncUrl=Deno.env.get("TKA_QUESTION_SYNC_URL")?.trim()??"",syncToken=Deno.env.get("TKA_QUESTION_SYNC_TOKEN")??"";
  if(!syncUrl||!syncToken)return reply({error:"Integrasi CBT belum dikonfigurasi. Secret sumber soal belum tersedia di server."},503);
  let endpoint:URL;try{endpoint=new URL(syncUrl)}catch{return reply({error:"Alamat integrasi soal tidak valid."},500)}
  if(endpoint.protocol!=="https:"||endpoint.pathname!=="/api/integrations/grisan/questions")return reply({error:"Alamat integrasi harus HTTPS dan memakai endpoint resmi Grisan."},500);
  let snapshot:Record<string,unknown>;
  try{
   const response=await fetch(endpoint,{method:"GET",headers:{Authorization:"Bearer "+syncToken,Accept:"application/json"},cache:"no-store",signal:AbortSignal.timeout(30000)});
   snapshot=await response.json() as Record<string,unknown>;
   if(!response.ok)throw new Error("Sumber soal menolak sinkronisasi.");
  }catch(error){
   await admin.from("universe_question_sync_runs").insert({source_key:"tka-platform",status:"failed",message:"Sumber soal tidak dapat dihubungi atau menolak permintaan."});
   return reply({error:error instanceof Error?error.message:"Sumber soal gagal dihubungi."},502);
  }
  const packages=Array.isArray(snapshot.packages)?snapshot.packages as Record<string,unknown>[]:[];
  const totalQuestions=packages.reduce((sum,p)=>sum+(Array.isArray(p.questions)?p.questions.length:0),0);
  if(!packages.length||packages.length>100||totalQuestions<1||totalQuestions>5000||packages.some(p=>typeof p.id!=="string"||typeof p.title!=="string"||!Array.isArray(p.questions)||p.questions.length===0)){
   await admin.from("universe_question_sync_runs").insert({source_key:"tka-platform",status:"failed",package_count:packages.length,question_count:totalQuestions,message:"Snapshot sumber tidak sesuai format atau batas sinkronisasi."});
   return reply({error:"Snapshot soal kosong, tidak lengkap, atau melebihi batas aman."},422);
  }
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(packages)));
  const contentHash=Array.from(new Uint8Array(digest)).map(byte=>byte.toString(16).padStart(2,"0")).join("");
  const {data:syncResult,error:syncError}=await admin.rpc("sync_universe_question_snapshot",{p_packages:packages,p_content_hash:contentHash});
  if(syncError){
   await admin.from("universe_question_sync_runs").insert({source_key:"tka-platform",status:"failed",package_count:packages.length,question_count:totalQuestions,content_hash:contentHash,message:"Database menolak snapshot soal; data lama dipertahankan."});
   return reply({error:"Snapshot gagal disimpan. Data bank soal sebelumnya tetap dipertahankan."},500);
  }
  return reply({ok:true,sync:syncResult,message:"Bank soal berhasil disinkronkan ke cache privat Grisan."});
 }
 if(body.action==="list"){
  const page=normalizePlayerListPage(body.page),pageSize=50;
  const search=typeof body.search==="string"?body.search.trim().slice(0,60).replace(/[,%()\\]/g," "):"";
  let playerQuery=admin.from("game_profiles")
   .select("id,username,display_name,avatar_key,created_at,class_id,class:game_classes(name,school_name)",{count:"exact"})
   .eq("role","player").order("created_at",{ascending:false}).order("id")
   .range(page*pageSize,page*pageSize+pageSize-1);
  if(search){const pattern="%"+search.replace(/[%_]/g,"\\ if(body.action==="list"){
  const {data:players,error}=await readAllPages((from,to)=>admin.from("game_profiles").select("id,username,display_name,avatar_key,created_at,class_id,class:game_classes(name,school_name)").eq("role","player").order("created_at",{ascending:false}).order("id").range(from,to));
  if(error)return reply({error:"Daftar pemain gagal dimuat. Silakan muat ulang."},500);
  const totals=new Map<string,number>();
  for(let from=0;;from+=1000){const {data:events,error:eventError}=await admin.from("player_point_events").select("player_id,points_delta").order("created_at",{ascending:true}).order("id",{ascending:true}).range(from,from+999);if(eventError)return reply({error:"Total poin pemain belum dapat dimuat."},500);for(const event of events??[])totals.set(event.player_id,(totals.get(event.player_id)??0)+event.points_delta);if(!events||events.length<1000)break;}
  return reply({players:(players??[]).map(({id,...p})=>({...p,points_total:totals.get(id)??0}))});
 }")+"%";playerQuery=playerQuery.or("username.ilike."+pattern+",display_name.ilike."+pattern);}
  const {data:players,error,count}=await playerQuery;
  if(error)return reply({error:"Daftar pemain gagal dimuat. Silakan muat ulang."},500);
  const {count:unassignedCount,error:unassignedError}=await admin.from("game_profiles")
   .select("id",{count:"exact",head:true}).eq("role","player").is("class_id",null);
  if(unassignedError)return reply({error:"Ringkasan penempatan kelas belum dapat dimuat."},500);
  const playerIds=(players??[]).map(player=>player.id);
  const totals=new Map<string,number>();
  if(playerIds.length){
   for(let from=0;;from+=1000){
    const {data:events,error:eventError}=await admin.from("player_point_events")
     .select("player_id,points_delta").in("player_id",playerIds)
     .order("created_at",{ascending:true}).order("id",{ascending:true}).range(from,from+999);
    if(eventError)return reply({error:"Total poin pemain pada halaman ini belum dapat dimuat."},500);
    for(const [playerId,total] of sumPlayerPoints(events??[]))totals.set(playerId,(totals.get(playerId)??0)+total);
    if(!events||events.length<1000)break;
   }
  }
  return reply({players:(players??[]).map(({id,...player})=>({...player,points_total:totals.get(id)??0})),total:count??0,unassignedTotal:unassignedCount??0,page,pageSize});
 }
 if(body.action==="list-classes"){
  const {data,error}=await readAllPages((from,to)=>admin.from("game_classes").select("id,school_name,name,created_at").order("school_name").order("name").order("id").range(from,to));
  if(error)return reply({error:"Daftar kelas belum dapat dimuat."},500);
  return reply({classes:data??[]});
 }
 if(body.action==="create-class"){
  const schoolName=typeof body.schoolName==="string"?body.schoolName.trim():"",className=typeof body.className==="string"?body.className.trim():"";
  if(schoolName.length<2||schoolName.length>80)return reply({error:"Nama sekolah harus 2–80 karakter."},400);
  if(className.length<1||className.length>40)return reply({error:"Nama kelas harus 1–40 karakter."},400);
  const {data,error}=await admin.from("game_classes").insert({school_name:schoolName,name:className}).select("id,school_name,name,created_at").single();
  if(error)return reply({error:error.code==="23505"?"Kelas tersebut sudah terdaftar.":"Kelas belum berhasil ditambahkan."},400);
  return reply({ok:true,class:data,message:"Kelas berhasil ditambahkan."});
 }
 if(body.action==="update-player-name"){
  const username=typeof body.username==="string"?body.username.trim().toLowerCase():"",displayName=typeof body.displayName==="string"?body.displayName.trim():"";
  if(!validCode(username))return reply({error:"Kode pemain tidak sesuai."},400);
  if(displayName.length<1||displayName.length>40)return reply({error:"Nama pemain harus 1–40 karakter."},400);
  const {data:player,error:findError}=await admin.from("game_profiles").select("id").eq("username",username).eq("role","player").maybeSingle();
  if(findError||!player)return reply({error:"Pemain tidak ditemukan."},404);
  const {error}=await admin.from("game_profiles").update({display_name:displayName,updated_at:new Date().toISOString()}).eq("id",player.id);
  if(error)return reply({error:"Nama pemain belum berhasil diperbarui."},400);
  return reply({ok:true,message:"Nama pemain berhasil diperbarui."});
 }
 if(body.action==="assign-class"){
  const username=typeof body.username==="string"?body.username.trim().toLowerCase():"",classId=body.classId===null?null:body.classId;
  if(!validCode(username))return reply({error:"Kode pemain tidak sesuai."},400);
  if(classId!==null&&!validId(classId))return reply({error:"Pilihan kelas tidak valid."},400);
  if(classId){const {data:room}=await admin.from("game_classes").select("id").eq("id",classId).maybeSingle();if(!room)return reply({error:"Kelas tidak ditemukan."},404)}
  const {data:player,error:findError}=await admin.from("game_profiles").select("id").eq("username",username).eq("role","player").maybeSingle();
  if(findError||!player)return reply({error:"Pemain tidak ditemukan."},404);
  const {error}=await admin.from("game_profiles").update({class_id:classId,updated_at:new Date().toISOString()}).eq("id",player.id);
  if(error)return reply({error:"Penempatan kelas belum berhasil."},400);
  return reply({ok:true,message:"Kelas pemain berhasil diperbarui."});
 }
 if(body.action==="bulk-create"||body.action==="create"){
  const rows=body.action==="create"?[{username:body.username,displayName:body.displayName}]:body.players,classId=body.classId;
  if(!Array.isArray(rows)||rows.length<1)return reply({error:"Isi minimal satu pemain."},400);
  if(rows.length>100)return reply({error:"Maksimal 100 pemain untuk sekali proses."},400);
  if(!validId(classId))return reply({error:"Pilih kelas terlebih dahulu sebelum membuat akun."},400);
  const {data:room}=await admin.from("game_classes").select("id,name,school_name").eq("id",classId).maybeSingle();
  if(!room)return reply({error:"Kelas yang dipilih tidak ditemukan."},404);
  const credentials:{username:string;displayName:string;password:string;className:string}[]=[],failed:{username:string;reason:string}[]=[],seen=new Set<string>(),usedPins=new Set<string>();
  for(const row of rows){
   const username=typeof row?.username==="string"?row.username.trim().toLowerCase():"",displayName=typeof row?.displayName==="string"?row.displayName.trim():"";
   if(!validCode(username)){failed.push({username:username||"(kosong)",reason:"Kode harus 3–20 karakter (huruf kecil, angka, garis bawah)."});continue}
   if(displayName.length<1||displayName.length>40){failed.push({username,reason:"Nama tampilan harus 1–40 karakter."});continue}
   if(seen.has(username)){failed.push({username,reason:"Kode muncul lebih dari sekali pada daftar ini."});continue}seen.add(username);
   const customPin=typeof row?.pin==="string"?row.pin.trim():"";
   if(customPin&&!/^\d{6,8}$/.test(customPin)){failed.push({username,reason:"PIN khusus harus 6–8 angka."});continue}
   if(customPin&&usedPins.has(customPin)){failed.push({username,reason:"PIN khusus sudah dipakai pada daftar ini."});continue}
   if(customPin)usedPins.add(customPin);
   const password=customPin?(usedPins.add(customPin),customPin):makeUniquePassword(usedPins);
   const {data:created,error:createError}=await admin.auth.admin.createUser({email:username+"@players.grisan.invalid",password,email_confirm:true,user_metadata:{player_code:username}});
   if(createError||!created.user){failed.push({username,reason:createError?.message?.includes("already")?"Kode pemain sudah digunakan.":"Akun tidak berhasil dibuat."});continue}
   const {error:insertError}=await admin.from("game_profiles").insert({id:created.user.id,username,display_name:displayName,role:"player",class_id:classId});
   if(insertError){await admin.auth.admin.deleteUser(created.user.id);failed.push({username,reason:insertError.code==="23505"?"Kode pemain sudah digunakan.":"Profil gagal dibuat; akun dibatalkan."});continue}
   credentials.push({username,displayName,password,className:room.name});
  }
  return reply({ok:credentials.length>0,message:credentials.length+" akun berhasil dibuat"+(failed.length?"; "+failed.length+" baris perlu diperiksa.":"."),credentials,failed});
 }
 if(body.action==="reset-passwords"){
  if(body.players!==undefined&&!Array.isArray(body.players))return reply({error:"Daftar pemain untuk reset tidak valid."},400);
  const requested=Array.isArray(body.players)?body.players:null;
  if(requested&&(!requested.length||requested.length>100))return reply({error:"Pilih 1–100 pemain untuk reset massal."},400);
  const normalized=requested?.map((row)=>({
   username:typeof row?.username==="string"?row.username.trim().toLowerCase():"",
   pin:typeof row?.pin==="string"?row.pin.trim():"",
  }))??null;
  if(normalized&&normalized.some((row)=>!validCode(row.username)))return reply({error:"Setiap baris harus memiliki kode pemain yang valid."},400);
  if(normalized&&new Set(normalized.map((row)=>row.username)).size!==normalized.length)return reply({error:"Kode pemain tidak boleh berulang."},400);
  if(normalized&&normalized.some((row)=>row.pin&&!/^\d{6,8}$/.test(row.pin)))return reply({error:"PIN khusus harus 6–8 angka."},400);
  const customPins=new Set((normalized??[]).map((row)=>row.pin).filter(Boolean));
  if(normalized&&customPins.size!==normalized.filter((row)=>row.pin).length)return reply({error:"Setiap pemain harus memiliki PIN khusus yang berbeda."},400);
  const {data:allPlayers,error:listError}=await readAllPages((from,to)=>admin.from("game_profiles").select("id,username,display_name,class_id").eq("role","player").order("username").order("id").range(from,to));
  if(listError)return reply({error:"Daftar pemain belum dapat dimuat."},500);
  const selected=normalized?new Set(normalized.map((row)=>row.username)):null;
  const players=(allPlayers??[]).filter((player)=>!selected||selected.has(player.username));
  if(normalized&&players.length!==normalized.length)return reply({error:"Ada kode pemain yang tidak ditemukan."},400);
  if(!players.length)return reply({error:"Belum ada pemain untuk direset."},404);
  const classIds=[...new Set(players.map((player)=>player.class_id).filter((id):id is string=>typeof id==="string"))];
  const {data:classes,error:classListError}=classIds.length
   ?await admin.from("game_classes").select("id,name").in("id",classIds)
   :{data:[],error:null};
  if(classListError)return reply({error:"Data kelas belum dapat dimuat untuk kartu PIN."},500);
  const classNames=new Map((classes??[]).map((item)=>[item.id,item.name]));
  const usedPins=new Set(customPins);
  const credentials:{username:string;displayName:string;password:string;className:string}[]=[],failed:{username:string;reason:string}[]=[];
  for(const player of players){
   const row=normalized?.find((item)=>item.username===player.username);
   const password=row?.pin||makeUniquePassword(usedPins);
   const {error}=await admin.auth.admin.updateUserById(player.id,{password});
   if(error){failed.push({username:player.username,reason:"PIN gagal diperbarui; coba ulangi peserta ini."});continue}
   credentials.push({username:player.username,displayName:player.display_name,password,className:classNames.get(player.class_id??"")??"Belum ditentukan"});
  }
  return reply({ok:credentials.length>0,message:credentials.length+" PIN berhasil diperbarui"+(failed.length?"; "+failed.length+" peserta gagal.": "."),credentials,failed});
 }
 if(body.action==="reset-password"){
  const username=typeof body.username==="string"?body.username.trim().toLowerCase():"";
  if(!validCode(username))return reply({error:"Kode pemain tidak sesuai."},400);
  const {data:player,error:findError}=await admin.from("game_profiles").select("id,username,display_name,class_id").eq("username",username).eq("role","player").maybeSingle();
  if(findError||!player)return reply({error:"Pemain tidak ditemukan."},404);
  let className="Belum ditentukan";
  if(player.class_id){
   const {data:playerClass,error:classError}=await admin.from("game_classes").select("name").eq("id",player.class_id).maybeSingle();
   if(classError)return reply({error:"Data kelas belum dapat dimuat untuk kartu PIN."},500);
   className=playerClass?.name??className;
  }
  const customPin=typeof body.pin==="string"?body.pin.trim():"";
  if(customPin&&!/^\d{6,8}$/.test(customPin))return reply({error:"PIN khusus harus 6–8 angka."},400);
  const password=customPin||makePassword(),{error}=await admin.auth.admin.updateUserById(player.id,{password});
  if(error)return reply({error:"PIN belum berhasil diperbarui."},400);
  return reply({ok:true,message:"PIN login diatur ulang. Kartu lama tidak berlaku; cetak kartu baru.",credentials:[{username:player.username,displayName:player.display_name,password,className}]});
 }
 return reply({error:"Aksi tidak dikenal."},400);
});