import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutPlayer } from "../login/actions";
import { updatePlayerProfile } from "./actions";
export const dynamic = "force-dynamic";
type ProfilePageProps = { searchParams: Promise<{ saved?: string; error?: string }> };
const avatars=[{key:"explorer-01",label:"Petualang",style:"adventurer"},{key:"comet-02",label:"Komet",style:"lorelei"},{key:"leaf-03",label:"Penjaga Hutan",style:"bottts"},{key:"star-04",label:"Bintang",style:"pixel-art"}];
export default async function PlayerProfilePage({searchParams}:ProfilePageProps){
 const {saved,error:formError}=await searchParams,supabase=await createClient(),{data}=await supabase.auth.getClaims(),userId=data?.claims?.sub;
 if(typeof userId!=="string")redirect("/login");
 const [{data:profile,error},{data:pointEvents}]=await Promise.all([
  supabase.from("game_profiles").select("username,display_name,avatar_key,avatar_config,role,class_id,class:game_classes(name,school_name)").eq("id",userId).maybeSingle(),
  supabase.from("player_point_events").select("points_delta,activity_type,reason,created_at").eq("player_id",userId).order("created_at",{ascending:false})
 ]);
 if(error||!profile)return <main className="auth-shell"><section className="auth-card"><span className="eyebrow">AKUN BELUM SIAP</span><h1>Profil pemain belum tersedia</h1><p className="auth-description">Hubungi pengelola untuk menyelesaikan penyiapan akun Grisan Universe.</p><form action={logoutPlayer}><button className="auth-submit" type="submit">Keluar dari akun</button></form></section></main>;
 const currentAvatar=avatars.find(a=>a.key===profile.avatar_key)??avatars[0],events=pointEvents??[],totalPoints=events.reduce((sum,event)=>sum+event.points_delta,0);
 const avatarConfig=(profile.avatar_config??{skinColor:"#f5c49e",hairStyle:"short",hairColor:"#49352e",eyeColor:"#3b5273",shirtColor:"#ff875f",pantsColor:"#344b70",shoeColor:"#f7f8ff",accessory:"cap"}) as {skinColor:string;hairStyle:string;hairColor:string;eyeColor:string;shirtColor:string;pantsColor:string;shoeColor:string;accessory:string};
 const choices: [string,string,[string,string][]][]=[
 ["skinColor","Warna kulit",[["#f5c49e","Sawo matang muda"],["#e8ae83","Hangat"],["#c9875d","Cokelat"],["#75452f","Gelap"]]],
 ["hairStyle","Model rambut",[["short","Pendek"],["curly","Keriting"],["long","Panjang"],["spiky","Runcing"]]],
 ["hairColor","Warna rambut",[["#49352e","Cokelat"],["#211b25","Hitam"],["#b87942","Cokelat terang"],["#d9d4ca","Perak"],["#315b48","Hijau gelap"],["#40365f","Ungu gelap"]]],
 ["eyeColor","Warna mata",[["#3b5273","Biru gelap"],["#2f795e","Hijau"],["#553b86","Ungu"]]],
 ["shirtColor","Warna baju",[["#ff875f","Jingga"],["#4f9cff","Biru"],["#39bd83","Hijau"],["#a27aff","Ungu"],["#f05f9b","Merah muda"],["#ffd45c","Kuning"]]],
 ["pantsColor","Warna celana",[["#344b70","Biru tua"],["#4c5d7d","Biru abu"],["#684b83","Ungu tua"],["#34745f","Hijau tua"]]],
 ["shoeColor","Warna sepatu",[["#f7f8ff","Putih"],["#ffd45c","Kuning"],["#ff875f","Jingga"],["#344b70","Biru tua"]]],
 ["accessory","Aksesori",[["none","Tanpa aksesori"],["cap","Topi petualang"],["comet","Orbit komet"],["leaf","Daun"],["star","Bintang"]]]
 ];
 return <main className="auth-shell"><section className="auth-card profile-card profile-edit-card">
  <Link className="brand auth-brand" href="/lounge"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
  <div className="profile-avatar profile-avatar-custom" style={{background:avatarConfig.shirtColor}} aria-label="Pratinjau warna avatar"><span>🧑</span></div><span className="eyebrow">PLAYER PROFILE</span><h1>Kenali Explorer-mu</h1><p className="auth-description">Atur bagian karakter satu per satu. Hasil kustom akan tampil pada model 3D-mu di Lounge setelah disimpan.</p>
  {saved==="1"?<p className="profile-success" role="status">Profil berhasil diperbarui.</p>:null}{formError?<p className="auth-error" role="alert">Nama atau pilihan avatar belum sesuai. Coba periksa kembali.</p>:null}
  <div className="player-record-summary"><div><span>Kelas</span><strong>{profile.class?.name??"Belum ditentukan"}</strong><small>{profile.class?.school_name??"Hubungi pengelola untuk penempatan kelas"}</small></div><div><span>Total poin</span><strong>{totalPoints.toLocaleString("id-ID")}</strong><small>poin terkumpul</small></div></div>
  <form className="auth-form profile-form" action={updatePlayerProfile}><label htmlFor="displayName">Nama tampilan</label><input id="displayName" name="displayName" type="text" minLength={1} maxLength={40} defaultValue={profile.display_name} required/>
   <label htmlFor="avatarKey">Gaya avatar</label><select id="avatarKey" name="avatarKey" defaultValue={currentAvatar.key}>{avatars.map(a=><option key={a.key} value={a.key}>{a.label}</option>)}</select>
   <p className="profile-avatar-help">Pilih warna dan aksesori di bawah. Karakter 3D yang sama akan digunakan di Lounge.</p>
   <div className="avatar-custom-grid">{choices.map(([name,label,options])=><div className="avatar-custom-field" key={name}><label htmlFor={name}>{label}</label><select id={name} name={name} defaultValue={avatarConfig[name as keyof typeof avatarConfig]}>{options.map(([value,text])=><option key={value} value={value}>{text}</option>)}</select></div>)}</div>
   <div className="profile-details"><div><dt>Kode pemain</dt><dd>{profile.username}</dd></div><div><dt>Peran</dt><dd>{profile.role==="admin"?"Pengelola":"Pemain"}</dd></div></div>
   <button className="auth-submit" type="submit">Simpan profil <span aria-hidden="true">➜</span></button>
  </form>
  <section className="player-history"><h2>Riwayat poin</h2>{events.length===0?<p>Belum ada aktivitas yang menghasilkan poin. Riwayat akan tercatat saat misi dan permainan mulai memberikan poin.</p>:<ol>{events.slice(0,12).map((event,index)=><li key={event.created_at+event.activity_type+index}><span><strong>{event.reason}</strong><small>{event.activity_type} · {new Date(event.created_at).toLocaleDateString("id-ID")}</small></span><b>{event.points_delta>0?"+":""}{event.points_delta} poin</b></li>)}</ol>}</section>
  {profile.role==="admin"?<Link className="admin-action-link" href="/admin">Buka Panel Pengelola →</Link>:null}<form action={logoutPlayer}><button className="auth-back profile-logout" type="submit">Keluar dari akun</button></form>
 </section></main>
}
