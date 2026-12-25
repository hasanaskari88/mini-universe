import Link from "next/link";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import AdminQuestionBank from "./question-bank";
import RacingQuestionBank from "./racing-question-bank";
export const dynamic="force-dynamic";
export default async function AdminQuestionsPage(){
 const supabase=await createClient();const {data}=await supabase.auth.getClaims();const userId=data?.claims?.sub;
 if(typeof userId!=="string")redirect("/login");
 const {data:profile}=await supabase.from("game_profiles").select("role").eq("id",userId).maybeSingle();
 if(!profile||profile.role!=="admin")redirect("/profile");
 return <main className="auth-shell admin-shell"><section className="auth-card admin-card admin-wide-card">
  <Link className="brand auth-brand" href="/lounge"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
  <Link className="profile-return-lounge" href="/admin">← Kembali ke Pengelola</Link>
  <span className="eyebrow">UNIVERSE LEARNING</span><h1>Bank Soal Universe</h1>
  <p className="auth-description">Sinkronkan paket soal terbit dari website CBT rekanan ke cache privat Grisan Universe.</p>
  <details className="admin-question-accordion"><summary>🏁 Bank Soal Balapan Grisan Circuit <span>Kelola soal bawaan</span></summary><RacingQuestionBank/></details>
  <details className="admin-question-accordion"><summary>📚 Bank Soal TKA dan Pengaturan Paket <span>Sinkronisasi, paket, dan pengaturan game</span></summary><AdminQuestionBank/></details>
 </section></main>
}
