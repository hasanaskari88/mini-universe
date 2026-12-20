import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutPlayer } from "../login/actions";

export const dynamic = "force-dynamic";

export default async function PlayerProfilePage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (typeof userId !== "string") {
    redirect("/login");
  }

  const { data: profile, error } = await supabase
    .from("game_profiles")
    .select("username, display_name, avatar_key, role")
    .eq("id", userId)
    .maybeSingle();

  if (error || !profile) {
    return (
      <main className="auth-shell">
        <section className="auth-card">
          <span className="eyebrow">AKUN BELUM SIAP</span>
          <h1>Profil pemain belum tersedia</h1>
          <p className="auth-description">
            Akun ini belum memiliki profil Grisan Universe. Hubungi pengelola untuk menyelesaikan penyiapan akun.
          </p>
          <form action={logoutPlayer}>
            <button className="auth-submit" type="submit">Keluar dari akun</button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="auth-shell">
      <section className="auth-card profile-card">
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>grisan universe<span className="brand-period">.</span></span>
        </Link>
        <div className="profile-avatar" aria-hidden="true">🪐</div>
        <span className="eyebrow">PLAYER PROFILE</span>
        <h1>Halo, {profile.display_name}!</h1>
        <p className="auth-description">Petualanganmu di Grisan Universe siap dimulai.</p>
        <dl className="profile-details">
          <div><dt>Kode pemain</dt><dd>{profile.username}</dd></div>
          <div><dt>Avatar</dt><dd>{profile.avatar_key}</dd></div>
        </dl>
        <p className="profile-coming-soon">Level, XP, koleksi, dan dunia permainan akan hadir pada tahap berikutnya.</p>
        {profile.role === "admin" ? <Link className="admin-action-link" href="/admin">Buka Panel Pengelola →</Link> : null}
        <form action={logoutPlayer}>
          <button className="auth-submit" type="submit">Keluar</button>
        </form>
        <Link className="auth-back" href="/">← Kembali ke beranda</Link>
      </section>
    </main>
  );
}
