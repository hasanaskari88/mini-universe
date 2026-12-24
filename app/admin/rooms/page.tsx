import Link from "next/link";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import AdminRoomDashboard from "./dashboard";
export const dynamic="force-dynamic";
export default async function AdminRoomsPage(){
 const supabase=await createClient();const {data}=await supabase.auth.getClaims();const userId=data?.claims?.sub;
 if(typeof userId!=="string")redirect("/login");
 const {data:profile}=await supabase.from("game_profiles").select("role").eq("id",userId).maybeSingle();
 if(!profile||profile.role!=="admin")redirect("/profile");
 return <main className="auth-shell admin-shell"><section className="auth-card admin-card admin-wide-card">
  <Link className="brand auth-brand" href="/lounge"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
  <Link className="profile-return-lounge" href="/admin">← Kembali ke Pengelola</Link>
  <span className="eyebrow">UNIVERSE ROOM CONTROL</span><h1>Pengelolaan Room</h1>
  <p className="auth-description">Pantau room aktif dan tutup room bermasalah tanpa menghapus riwayat permainan.</p>
  <AdminRoomDashboard/>
 </section></main>
}
