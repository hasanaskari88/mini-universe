import Link from "next/link";
import ThemePicker from "../components/theme-picker";

export default function LoungePage() {
  return (
    <main className="world-lounge">
      <header className="world-header">
        <Link className="brand" href="/"><span className="brand-mark">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <div className="world-header-right"><span className="world-online"><i/> WORLD 001 · LOBBY</span><Link className="world-login" href="/login">Masuk ↗</Link></div>
        <ThemePicker/>
      </header>
      <section className="world-stage">
        <div className="world-sky"><span className="world-cloud wc-one"/><span className="world-cloud wc-two"/><span className="world-spark">✦</span><span className="world-spark ws-two">✧</span></div>
        <div className="world-title"><span className="eyebrow">WELCOME, EXPLORER!</span><h1>Temukan duniamu.<br/><em>Mulai petualangan!</em></h1><p>Lounge adalah tempat berkumpul sebelum menjelajahi arena, menyelesaikan tantangan, dan mengumpulkan pengalaman.</p><div className="world-hero-actions"><Link className="primary-link" href="/login">Masuk ke Lounge <span>➜</span></Link><Link className="world-guest-link" href="/racing">Coba balapan matematika ↗</Link></div></div>
        <div className="world-platform" aria-label="Ilustrasi lounge 3D dengan avatar dan pulau">
          <div className="world-island-back"/><div className="world-portal portal-purple"><span>✦</span><small>QUEST</small></div><div className="world-portal portal-blue"><span>🏁</span><small>RACING</small></div>
          <div className="world-tree tree-left">🌳</div><div className="world-tree tree-right">🌴</div>
          <div className="world-avatar avatar-left"><span>🧑‍🚀</span><i/></div><div className="world-avatar avatar-mid"><span>🧑🏻‍🎤</span><i/></div><div className="world-avatar avatar-right"><span>🧑🏽‍🚀</span><i/></div>
          <div className="world-bench">🛋️</div><div className="world-platform-label">EXPLORER SOCIAL HUB</div>
        </div>
      </section>
      <section className="world-destinations"><div className="world-section-heading"><span className="eyebrow">CHOOSE YOUR WORLD</span><h2>Mau ke mana hari ini?</h2><p>Pilih portal untuk memulai pengalamanmu.</p></div>
        <div className="world-portal-grid">
          <Link className="world-destination racing-destination" href="/racing"><span className="destination-icon">🏎️</span><span className="destination-tag">GAME PERTAMA</span><strong>Grisan Racing</strong><small>Balapan dengan boost dari jawaban matematika.</small><b>Masuk arena →</b></Link>
          <Link className="world-destination quest-destination" href="/play"><span className="destination-icon">🧩</span><span className="destination-tag">MODE DEMO</span><strong>Mini Challenge</strong><small>Tantangan singkat untuk mencoba kemampuanmu.</small><b>Coba tantangan →</b></Link>
          <Link className="world-destination profile-destination" href="/profile"><span className="destination-icon">🧑‍🚀</span><span className="destination-tag">IDENTITAS</span><strong>Avatar & Profil</strong><small>Atur nama tampilan dan avatar Explorer-mu.</small><b>Lihat profil →</b></Link>
          <Link className="world-destination leaderboard-destination" href="/leaderboard"><span className="destination-icon">🏆</span><span className="destination-tag">HALL OF FAME</span><strong>Papan Peringkat</strong><small>Lihat perolehan poin global, kelas, dan sekolah.</small><b>Lihat peringkat →</b></Link>
        </div>
      </section>
      <footer className="world-footer"><Link href="/">← Beranda</Link><span>Grisan Universe · Explore, learn, and play</span><Link href="/register">Info akun pemain</Link></footer>
    </main>
  );
}
