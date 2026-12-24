import Link from "next/link";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {logoutPlayer} from "../login/actions";
import PlayerManager from "./player-manager";
import BroadcastComposer from "./broadcast-composer";
export const dynamic="force-dynamic";
export default async function AdminPage(){
 const supabase=await createClient();const {data}=await supabase.auth.getClaims();const userId=data?.claims?.sub;
 if(typeof userId!=="string")redirect("/login");
 const {data:profile}=await supabase.from("game_profiles").select("username,display_name,role").eq("id",userId).maybeSingle();
 if(!profile||profile.role!=="admin")redirect("/profile");
 return <main className="auth-shell admin-shell admin-workspace"><section className="auth-card admin-card admin-wide-card admin-workspace-card">
  <Link className="brand auth-brand" href="/lounge"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
  <span className="eyebrow">ADMINISTRATION</span><h1>Panel Pengelola</h1><p className="auth-description">Selamat datang, {profile.display_name}. Kelola akun pemain dari satu tempat.</p>
  <div className="admin-status"><strong>Akun pengelola aktif</strong><span>Kode pengelola: {profile.username}</span><span>Peran: Administrator</span></div>
  <div className="admin-entry-links"><Link href="/admin/activity" className="admin-entry-link">🏆 Hall of Fame & Season <span>Kelola klasemen aktif, arsip pencapaian, dan kompetisi baru</span></Link><Link href="/admin/rooms" className="admin-entry-link">🚪 Pengelolaan Room <span>Pantau, filter, dan force close room bermasalah</span></Link><Link href="/admin/questions" className="admin-entry-link">📚 Bank Soal <span>Kelola sumber materi dan sinkronisasi soal</span></Link><Link href="/games" className="admin-entry-link">🎮 Hub Game <span>Periksa permainan yang tersedia di Universe</span></Link></div>
  <BroadcastComposer/>
  <PlayerManager/>
  <form action={logoutPlayer}><button className="auth-submit" type="submit">Keluar</button></form><Link className="auth-back" href="/profile">← Kembali ke profil</Link>
 </section></main>
}