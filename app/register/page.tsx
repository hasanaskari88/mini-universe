import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link className="brand auth-brand" href="/"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <span className="eyebrow">PENDAFTARAN AKUN</span>
        <h1>Pendaftaran mandiri ditutup</h1>
        <p className="auth-description">Akun pengelola pertama Grisan Universe sudah terdaftar. Untuk menjaga keamanan, pendaftaran publik tidak tersedia. Akun pemain akan dibuat atau dibagikan oleh pengelola.</p>
        <Link className="auth-submit auth-submit-link" href="/login">Masuk ke akun <span aria-hidden="true">➜</span></Link>
        <Link className="auth-back" href="/lounge">← Kembali ke Lounge</Link>
      </section>
    </main>
  );
}
