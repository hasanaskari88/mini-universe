import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:Record<string,unknown>,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS") return new Response("ok",{headers:cors});
 if(req.method!=="POST") return reply({error:"Metode tidak diizinkan."},405);
 const url=Deno.env.get("SUPABASE_URL"), anon=Deno.env.get("SUPABASE_ANON_KEY"), service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"), header=req.headers.get("Authorization");
 if(!url||!anon||!service||!header) return reply({error:"Konfigurasi layanan belum lengkap."},500);
 const auth=createClient(url,anon,{auth:{persistSession:false}});
 const {data:userData,error:userError}=await auth.auth.getUser(header.replace(/^Bearer\s+/i,""));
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
  const password=typeof body.password==="string"?body.password:"";
  if(!/^[a-z0-9_]{3,20}$/.test(username))return reply({error:"Kode pemain harus 3–20 karakter: huruf kecil, angka, atau garis bawah."},400);
  if(displayName.length<1||displayName.length>40)return reply({error:"Nama tampilan harus 1–40 karakter."},400);
  if(password.length<8)return reply({error:"Password awal minimal 8 karakter."},400);
  const {data:created,error:createError}=await admin.auth.admin.createUser({email:username+"@players.grisan.invalid",password,email_confirm:true,user_metadata:{player_code:username}});
  if(createError||!created.user)return reply({error:createError?.message??"Akun tidak berhasil dibuat."},400);
  const {error:insertError}=await admin.from("game_profiles").insert({id:created.user.id,username,display_name:displayName,role:"player"});
  if(insertError){await admin.auth.admin.deleteUser(created.user.id);return reply({error:insertError.code==="23505"?"Kode pemain sudah digunakan.":"Profil gagal dibuat; akun dibatalkan."},400)}
  return reply({ok:true,message:"Akun pemain berhasil dibuat."});
 }
 if(body.action==="reset-password"){
  const username=typeof body.username==="string"?body.username.trim().toLowerCase():"";
  const password=typeof body.password==="string"?body.password:"";
  if(!/^[a-z0-9_]{3,20}$/.test(username)||password.length<8)return reply({error:"Kode pemain atau password baru tidak sesuai. Password minimal 8 karakter."},400);
  const {data:player,error:findError}=await admin.from("game_profiles").select("id").eq("username",username).eq("role","player").maybeSingle();
  if(findError||!player)return reply({error:"Pemain tidak ditemukan."},404);
  const {error}=await admin.auth.admin.updateUserById(player.id,{password});
  if(error)return reply({error:"Password belum berhasil diperbarui."},400);
  return reply({ok:true,message:"Password pemain berhasil diperbarui."});
 }
 return reply({error:"Aksi tidak dikenal."},400);
});