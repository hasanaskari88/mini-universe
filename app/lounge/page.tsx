import Link from "next/link";
import ThemePicker from "../components/theme-picker";

export default function LoungePage() {
  return (
    <main className="simple-lounge">
      <header className="simple-lounge-header">
        <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <div className="simple-lounge-actions"><span className="lounge-room-label"><i /> RUANG UTAMA</span><Link className="simple-login-link" href="/login">Masuk ↗</Link></div>
        <ThemePicker />
      </header>

      <section className="simple-lounge-hero">
        <div className="simple-lounge-copy">
          <span className="eyebrow">THE HANGOUT PLACE</span>
          <h1>Welcome to<br /><span className="gradient-text">the Lounge.</span></h1>
          <p>Tempat singgah para Explorer sebelum masuk ke dunia permainan. Siapkan profilmu, pilih avatar, lalu mulai petualangan.</p>
          <div className="simple-lounge-buttons">
            <Link className="primary-link" href="/login">Masuk ke Lounge <span aria-hidden="true">➜</span></Link>
            <Link className="simple-secondary-link" href="/play">Lihat arena demo</Link>
          </div>
          <small className="simple-lounge-note">Belum punya akun? Akun pemain disiapkan oleh pengelola.</small>
        </div>
        <div className="simple-lounge-art" aria-label="Ilustrasi ruang berkumpul Grisan Universe">
          <div className="lounge-window"><span>✦</span><span>☾</span><span>✧</span></div>
          <div className="lounge-sofa"><span>🧑‍🚀</span><span>🪐</span><span>🧑‍🚀</span></div>
          <div className="lounge-coffee">☕</div>
          <div className="lounge-rug" />
        </div>
      </section>

      <section className="simple-lounge-room">
        <div><span className="eyebrow">YOUR NEXT STOP</span><h2>Tempat petualangan dimulai</h2><p>Masuk dengan akunmu untuk menyiapkan profil. Setelah itu, kamu bisa menuju arena dan dunia berikutnya.</p></div>
        <Link className="simple-arena-card" href="/play"><span>⚔️</span><div><strong>Battle Arena</strong><small>Demo tantangan edukatif</small></div><b>↗</b></Link>
      </section>

      <footer className="simple-lounge-footer"><Link href="/">← Beranda</Link><span>Grisan Universe · Ruang berkumpul Explorer</span><Link href="/register">Info pendaftaran</Link></footer>
    </main>
  );
}
