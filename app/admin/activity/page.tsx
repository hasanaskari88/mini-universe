import Link from "next/link";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import AdminActivityDashboard from "./dashboard";
export const dynamic="force-dynamic";
export default async function AdminActivityPage(){
 const supabase=await createClient();const {data}=await supabase.auth.getClaims();const userId=data?.claims?.sub;
 if(typeof userId!=="string")redirect("/login");
 const {data:profile}=await supabase.from("game_profiles").select("role").eq("id",userId).maybeSingle();
 if(!profile||profile.role!=="admin")redirect("/profile");
 return <main className="auth-shell admin-shell admin-workspace"><section className="auth-card admin-card admin-wide-card admin-workspace-card">
  <Link className="brand auth-brand" href="/lounge"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
  <Link className="profile-return-lounge" href="/admin">← Kembali ke Pengelola</Link>
  <span className="eyebrow">UNIVERSE ANALYTICS</span><h1>Rekap & Klasemen</h1>
  <p className="auth-description">Aktivitas dan hasil yang tercatat di server Grisan Universe.</p>
  <AdminActivityDashboard/>
 </section></main>
}
