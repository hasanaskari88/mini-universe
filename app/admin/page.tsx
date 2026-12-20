import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutPlayer } from "../login/actions";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (typeof userId !== "string") {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("game_profiles")
    .select("username, display_name, role")
    .eq("id", userId)
    .maybeSingle();

  if (!profile || profile.role !== "admin") {
    redirect("/profile");
  }

  return (
    <main className="auth-shell">
      <section className="auth-card admin-card">
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>grisan universe<span className="brand-period">.</span></span>
        </Link>
        <span className="eyebrow">ADMINISTRATION</span>
        <h1>Panel Pengelola</h1>
        <p className="auth-description">
          Selamat datang, {profile.display_name}. Akun pengelola sudah dikenali.
        </p>
        <div className="admin-status">
          <strong>Fondasi panel aktif</strong>
          <span>Kode pengelola: {profile.username}</span>
          <span>Peran: Administrator</span>
        </div>
        <div className="admin-next">
          <strong>Modul berikutnya</strong>
          <p>Pembuatan akun pemain, pengaturan ulang password, dan ringkasan aktivitas akan ditambahkan melalui proses server yang aman.</p>
        </div>
        <form action={logoutPlayer}>
          <button className="auth-submit" type="submit">Keluar</button>
        </form>
        <Link className="auth-back" href="/profile">← Kembali ke profil</Link>
      </section>
    </main>
  );
}
