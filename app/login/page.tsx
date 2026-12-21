import Link from "next/link";
import { loginPlayer } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="auth-shell">
      <div className="auth-card">
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>grisan universe<span className="brand-period">.</span></span>
        </Link>
        <span className="eyebrow">SELAMAT DATANG, EXPLORER!</span>
        <h1>Masuk ke duniamu</h1>
        <p className="auth-description">
          Gunakan kode pemain dan PIN login dari kartu yang diberikan pengelola Grisan Universe.
        </p>

        {error ? (
          <p className="auth-error" role="alert">
            {error === "invalid"
              ? "Periksa kembali kode pemain dan password."
              : "Kode pemain atau password belum sesuai. Silakan coba lagi."}
          </p>
        ) : null}

        <form className="auth-form" action={loginPlayer}>
          <label htmlFor="playerCode">Kode pemain</label>
          <input
            id="playerCode"
            name="playerCode"
            type="text"
            autoComplete="username"
            minLength={3}
            maxLength={20}
            pattern="[A-Za-z0-9_]{3,20}"
            placeholder="Contoh: pemain_01"
            required
          />
          <label htmlFor="password">Password / PIN login</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            minLength={1}
            placeholder="Masukkan password atau PIN"
            required
          />
          <button className="auth-submit" type="submit">Masuk dan mulai bermain <span aria-hidden="true">➜</span></button>
        </form>
        <p className="auth-help">Akun pemain dibuat oleh pengelola. Jika belum memiliki kode pemain, hubungi pengelola Grisan Universe.</p>
        <Link className="auth-back" href="/">← Kembali ke beranda</Link>
      </div>
    </main>
  );
}
