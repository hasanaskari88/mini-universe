import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutPlayer } from "../login/actions";
import { updatePlayerProfile } from "./actions";

export const dynamic = "force-dynamic";

type ProfilePageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

const avatars = [
  { key: "explorer-01", label: "Explorer", icon: "🧑‍🚀" },
  { key: "comet-02", label: "Comet", icon: "☄️" },
  { key: "leaf-03", label: "Leaf", icon: "🌿" },
  { key: "star-04", label: "Star", icon: "⭐" },
];

export default async function PlayerProfilePage({ searchParams }: ProfilePageProps) {
  const { saved, error: formError } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (typeof userId !== "string") redirect("/login");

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
          <p className="auth-description">Hubungi pengelola untuk menyelesaikan penyiapan akun Grisan Universe.</p>
          <form action={logoutPlayer}><button className="auth-submit" type="submit">Keluar dari akun</button></form>
        </section>
      </main>
    );
  }

  const currentAvatar = avatars.find((avatar) => avatar.key === profile.avatar_key) ?? avatars[0];

  return (
    <main className="auth-shell">
      <section className="auth-card profile-card profile-edit-card">
        <Link className="brand auth-brand" href="/lounge"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <div className="profile-avatar" aria-hidden="true">{currentAvatar.icon}</div>
        <span className="eyebrow">PLAYER PROFILE</span>
        <h1>Kenali Explorer-mu</h1>
        <p className="auth-description">Atur nama tampilan dan pilih avatar untuk identitasmu di Universe.</p>
        {saved === "1" ? <p className="profile-success" role="status">Profil berhasil diperbarui.</p> : null}
        {formError ? <p className="auth-error" role="alert">Nama atau avatar belum sesuai. Coba periksa kembali.</p> : null}
        <form className="auth-form profile-form" action={updatePlayerProfile}>
          <label htmlFor="displayName">Nama tampilan</label>
          <input id="displayName" name="displayName" type="text" minLength={1} maxLength={40} defaultValue={profile.display_name} required />
          <label htmlFor="avatarKey">Pilih avatar</label>
          <select id="avatarKey" name="avatarKey" defaultValue={currentAvatar.key}>
            {avatars.map((avatar) => <option key={avatar.key} value={avatar.key}>{avatar.icon} {avatar.label}</option>)}
          </select>
          <div className="profile-details"><div><dt>Kode pemain</dt><dd>{profile.username}</dd></div><div><dt>Peran</dt><dd>{profile.role === "admin" ? "Pengelola" : "Pemain"}</dd></div></div>
          <button className="auth-submit" type="submit">Simpan profil <span aria-hidden="true">➜</span></button>
        </form>
        {profile.role === "admin" ? <Link className="admin-action-link" href="/admin">Buka Panel Pengelola →</Link> : null}
        <form action={logoutPlayer}><button className="auth-back profile-logout" type="submit">Keluar dari akun</button></form>
      </section>
    </main>
  );
}
