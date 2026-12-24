import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutPlayer } from "../login/actions";
import { updatePlayerProfile } from "./actions";
import AvatarCustomizer from "../components/avatar-customizer";
import type { AvatarConfig } from "../components/avatar-model";
export const dynamic = "force-dynamic";
type ProfilePageProps = { searchParams: Promise<{ saved?: string; error?: string }> };
const avatars=[{key:"explorer-01",label:"Petualang",style:"adventurer"},{key:"comet-02",label:"Komet",style:"lorelei"},{key:"leaf-03",label:"Penjaga Hutan",style:"bottts"},{key:"star-04",label:"Bintang",style:"pixel-art"}];
export default async function PlayerProfilePage({searchParams}:ProfilePageProps){
 const {saved,error:formError}=await searchParams,supabase=await createClient(),{data}=await supabase.auth.getClaims(),userId=data?.claims?.sub;
 if(typeof userId!=="string")redirect("/login");
 const {data:profile,error}=await supabase.from("game_profiles").select("username,display_name,avatar_key,avatar_config,role,class_id,class:game_classes(name,school_name)").eq("id",userId).maybeSingle();
 const pointEvents:{points_delta:number;activity_type:string;reason:string;created_at:string}[]=[];
 let pointHistoryError=false;
 for(let from=0;;from+=1000){
  const {data:page,error:pageError}=await supabase.from("player_point_events").select("points_delta,activity_type,reason,created_at,id").eq("player_id",userId).order("created_at",{ascending:false}).order("id",{ascending:false}).range(from,from+999);
  if(pageError){pointHistoryError=true;break;}
  pointEvents.push(...(page??[]).map(({points_delta,activity_type,reason,created_at})=>({points_delta,activity_type,reason,created_at})));
  if(!page||page.length<1000)break;
 }
 if(error||!profile)return <main className="auth-shell"><section className="auth-card"><span className="eyebrow">AKUN BELUM SIAP</span><h1>Profil pemain belum tersedia</h1><p className="auth-description">Hubungi pengelola untuk menyelesaikan penyiapan akun Grisan Universe.</p><form action={logoutPlayer}><button className="auth-submit" type="submit">Keluar dari akun</button></form></section></main>;
 const currentAvatar=avatars.find(a=>a.key===profile.avatar_key)??avatars[0],events=pointEvents,totalPoints=events.reduce((sum,event)=>sum+event.points_delta,0);
 const avatarConfig=(profile.avatar_config??{genderStyle:"masculine",skinColor:"#f5c49e",hairStyle:"short",hairColor:"#49352e",eyeColor:"#3b5273",shirtColor:"#ff875f",pantsColor:"#344b70",shoeColor:"#f7f8ff",outfitStyle:"tee",accessory:"cap",accessoryColor:"#ffd45c"}) as AvatarConfig;

 return <main className="auth-shell profile-workspace"><section className="auth-card profile-card profile-edit-card profile-wide-card">
  <Link className="brand auth-brand" href="/lounge"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
  <Link className="profile-return-lounge" href="/lounge">← Kembali ke Lounge</Link>
  <span className="eyebrow">PLAYER PROFILE</span><h1>Kenali Explorer-mu</h1><p className="auth-description">Bangun karakter khasmu. Pilih gaya, rambut, pakaian, warna, dan aksesori; semua pilihan bebas dipadukan.</p>
  {saved==="1"?<p className="profile-success" role="status">Profil berhasil diperbarui.</p>:null}{formError?<p className="auth-error" role="alert">Nama atau pilihan avatar belum sesuai. Coba periksa kembali.</p>:null}
  <div className="player-record-summary"><div><span>Kelas</span><strong>{profile.class?.name??"Belum ditentukan"}</strong><small>{profile.class?.school_name??"Hubungi pengelola untuk penempatan kelas"}</small></div><div><span>Total poin</span><strong>{pointHistoryError?"—":totalPoints.toLocaleString("id-ID")}</strong><small>poin terkumpul</small></div></div>
  <div className="profile-content-grid"><form className="auth-form profile-form" action={updatePlayerProfile}><label htmlFor="displayName">Nama tampilan</label><input id="displayName" name="displayName" type="text" minLength={1} maxLength={40} defaultValue={profile.display_name} required/>
   <input type="hidden" name="avatarKey" value={currentAvatar.key}/>
   <p className="profile-avatar-help">Ubah penampilan dan lihat hasil karakter 3D secara langsung. Simpan jika sudah cocok.</p>
   <AvatarCustomizer initialConfig={avatarConfig}/>
   <div className="profile-details"><div><dt>Kode pemain</dt><dd>{profile.username}</dd></div><div><dt>Peran</dt><dd>{profile.role==="admin"?"Pengelola":"Pemain"}</dd></div></div>
   <button className="auth-submit" type="submit">Simpan profil <span aria-hidden="true">➜</span></button>
  </form>
  <section className="player-history"><h2>Riwayat poin</h2>{pointHistoryError?<p>Riwayat poin belum dapat dimuat. Muat ulang halaman untuk mencoba kembali.</p>:events.length===0?<p>Belum ada aktivitas yang menghasilkan poin. Riwayat akan tercatat saat misi dan permainan mulai memberikan poin.</p>:<ol>{events.slice(0,12).map((event,index)=><li key={event.created_at+event.activity_type+index}><span><strong>{event.reason}</strong><small>{event.activity_type} · {new Date(event.created_at).toLocaleDateString("id-ID")}</small></span><b>{event.points_delta>0?"+":""}{event.points_delta} poin</b></li>)}</ol>}</section>
  </div>
  {profile.role==="admin"?<Link className="admin-action-link" href="/admin">Buka Panel Pengelola →</Link>:null}<form action={logoutPlayer}><button className="auth-back profile-logout" type="submit">Keluar dari akun</button></form>
 </section></main>
}
