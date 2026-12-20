import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:Record<string,unknown>,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
const makePassword=()=>{const alphabet="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";const bytes=new Uint8Array(14);crypto.getRandomValues(bytes);return Array.from(bytes,b=>alphabet[b%alphabet.length]).join("")};
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS") return new Response("ok",{headers:cors});
 if(req.method!=="POST") return reply({error:"Metode tidak diizinkan."},405);
 const url=Deno.env.get("SUPABASE_URL"), anon=Deno.env.get("SUPABASE_ANON_KEY"), service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"), header=req.headers.get("Authorization");
 if(!url||!anon||!service||!header) return reply({error:"Konfigurasi layanan belum lengkap."},500);
 const auth=createClient(url,anon,{auth:{persistSession:false}});
 const {data:userData,error:userError}=await auth.auth.getUser((header.startsWith("Bearer ")?header.slice(7):header));
 if(userError||!userData.user) return reply({error:"Sesi login tidak valid."},401);
 const admin=createClient(url,service,{auth:{persistSession:false}});
 const {data:profile,error:profileError}=await admin.from("game_profiles").select("role").eq("id",userData.user.id).maybeSingle();
 if(profileError||profile?.role!=="admin") return reply({error:"Akses khusus pengelola."},403);
 let body:Record<string,unknown>; try{body=await req.json()}catch{return reply({error:"Data permintaan tidak valid."},400)}
 if(body.action==="list"){
  const {data,error}=await admin.from("game_profiles").select("username,display_name,avatar_key,created_at").eq("role","player").order("created_at",{ascending:false});
  if(error)return reply({error:"Daftar pemain gagal dimuat."},500); return reply({players:data??[]});
 }
 if(body.action==="create"){
  const username=typeof body.username==="string"?body.username.trim().toLowerCase():"";
  const displayName=typeof body.displayName==="string"?body.displayName.trim():"";
  if(!/^[a-z0-9_]{3,20}$/.test(username))return reply({error:"Kode pemain harus 3–20 karakter: huruf kecil, angka, atau garis bawah."},400);
  if(displayName.length<1||displayName.length>40)return reply({error:"Nama tampilan harus 1–40 karakter."},400);
  const password=makePassword();
  const {data:created,error:createError}=await admin.auth.admin.createUser({email:username+"@players.grisan.invalid",password,email_confirm:true,user_metadata:{player_code:username}});
  if(createError||!created.user)return reply({error:createError?.message??"Akun tidak berhasil dibuat."},400);
  const {error:insertError}=await admin.from("game_profiles").insert({id:created.user.id,username,display_name:displayName,role:"player"});
  if(insertError){await admin.auth.admin.deleteUser(created.user.id);return reply({error:insertError.code==="23505"?"Kode pemain sudah digunakan.":"Profil gagal dibuat; akun dibatalkan."},400)}
  return reply({ok:true,message:"Akun berhasil dibuat. Cetak kartu login dan serahkan secara pribadi.",credential:{username,displayName,password}});
 }
 if(body.action==="reset-password"){
  const username=typeof body.username==="string"?body.username.trim().toLowerCase():"";
  if(!/^[a-z0-9_]{3,20}$/.test(username))return reply({error:"Kode pemain tidak sesuai."},400);
  const {data:player,error:findError}=await admin.from("game_profiles").select("id,username,display_name").eq("username",username).eq("role","player").maybeSingle();
  if(findError||!player)return reply({error:"Pemain tidak ditemukan."},404);
  const password=makePassword();
  const {error}=await admin.auth.admin.updateUserById(player.id,{password});
  if(error)return reply({error:"Password belum berhasil diperbarui."},400);
  return reply({ok:true,message:"Password diatur ulang. Kartu lama tidak berlaku; cetak kartu baru.",credential:{username:player.username,displayName:player.display_name,password}});
 }
 return reply({error:"Aksi tidak dikenal."},400);
});