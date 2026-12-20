import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:Record<string,unknown>,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const makePassword=()=>{const a="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";const b=new Uint8Array(14);crypto.getRandomValues(b);return Array.from(b,x=>a[x%a.length]).join("")};
const validCode=(v:unknown)=>typeof v==="string"&&/^[a-z0-9_]{3,20}$/.test(v.trim().toLowerCase());
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return reply({error:"Metode tidak diizinkan."},405);
 const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),header=req.headers.get("Authorization");
 if(!url||!anon||!service||!header)return reply({error:"Konfigurasi layanan belum lengkap."},500);
 // Ambil token secara langsung agar awalan Bearer tidak ikut terkirim ke Auth.
 const token=header.toLowerCase().startsWith("bearer ")?header.slice(7).trim():header.trim();
 if(!token)return reply({error:"Sesi login tidak ditemukan. Silakan masuk kembali."},401);
 const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:userData,error:userError}=await auth.auth.getUser(token);
 if(userError||!userData.user)return reply({error:"Sesi login tidak valid atau sudah berakhir. Silakan masuk kembali."},401);
 const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:profile,error:profileError}=await admin.from("game_profiles").select("role").eq("id",userData.user.id).maybeSingle();
 if(profileError||profile?.role!=="admin")return reply({error:"Akses khusus pengelola."},403);
 let body:Record<string,unknown>;try{body=await req.json()}catch{return reply({error:"Data permintaan tidak valid."},400)}
 if(body.action==="list"){
  const {data,error}=await admin.from("game_profiles").select("username,display_name,avatar_key,created_at").eq("role","player").order("created_at",{ascending:false});
  if(error)return reply({error:"Daftar pemain gagal dimuat. Silakan muat ulang."},500);
  return reply({players:data??[]});
 }
 if(body.action==="bulk-create"||body.action==="create"){
  const rows=body.action==="create"?[{username:body.username,displayName:body.displayName}]:body.players;
  if(!Array.isArray(rows)||rows.length<1)return reply({error:"Isi minimal satu pemain."},400);
  if(rows.length>100)return reply({error:"Maksimal 100 pemain untuk sekali proses."},400);
  const credentials:{username:string;displayName:string;password:string}[]=[],failed:{username:string;reason:string}[]=[],seen=new Set<string>();
  for(const row of rows){
   const username=typeof row?.username==="string"?row.username.trim().toLowerCase():"",displayName=typeof row?.displayName==="string"?row.displayName.trim():"";
   if(!validCode(username)){failed.push({username:username||"(kosong)",reason:"Kode harus 3–20 karakter (huruf kecil, angka, garis bawah)."});continue}
   if(displayName.length<1||displayName.length>40){failed.push({username,reason:"Nama tampilan harus 1–40 karakter."});continue}
   if(seen.has(username)){failed.push({username,reason:"Kode muncul lebih dari sekali pada daftar ini."});continue}seen.add(username);
   const password=makePassword();
   const {data:created,error:createError}=await admin.auth.admin.createUser({email:username+"@players.grisan.invalid",password,email_confirm:true,user_metadata:{player_code:username}});
   if(createError||!created.user){failed.push({username,reason:createError?.message?.includes("already")?"Kode pemain sudah digunakan.":"Akun tidak berhasil dibuat."});continue}
   const {error:insertError}=await admin.from("game_profiles").insert({id:created.user.id,username,display_name:displayName,role:"player"});
   if(insertError){await admin.auth.admin.deleteUser(created.user.id);failed.push({username,reason:insertError.code==="23505"?"Kode pemain sudah digunakan.":"Profil gagal dibuat; akun dibatalkan."});continue}
   credentials.push({username,displayName,password});
  }
  return reply({ok:credentials.length>0,message:credentials.length+" akun berhasil dibuat"+(failed.length?"; "+failed.length+" baris perlu diperiksa.":"."),credentials,failed});
 }
 if(body.action==="reset-password"){
  const username=typeof body.username==="string"?body.username.trim().toLowerCase():"";
  if(!validCode(username))return reply({error:"Kode pemain tidak sesuai."},400);
  const {data:player,error:findError}=await admin.from("game_profiles").select("id,username,display_name").eq("username",username).eq("role","player").maybeSingle();
  if(findError||!player)return reply({error:"Pemain tidak ditemukan."},404);
  const password=makePassword(),{error}=await admin.auth.admin.updateUserById(player.id,{password});
  if(error)return reply({error:"Password belum berhasil diperbarui."},400);
  return reply({ok:true,message:"Password diatur ulang. Kartu lama tidak berlaku; cetak kartu baru.",credentials:[{username:player.username,displayName:player.display_name,password}]});
 }
 return reply({error:"Aksi tidak dikenal."},400);
});