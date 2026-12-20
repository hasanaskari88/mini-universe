import Link from "next/link";
import ThemePicker from "../components/theme-picker";

const destinations = [
  { icon: "⚔️", title: "Battle Arena", tag: "TANTANGAN", copy: "Uji kemampuanmu dalam arena tantangan edukatif.", href: "/play", tone: "lounge-arena" },
  { icon: "🌴", title: "Adventure World", tag: "SEGERA HADIR", copy: "Jelajahi pulau, temukan misi, dan kumpulkan kejutan.", href: "#petualangan", tone: "lounge-adventure" },
  { icon: "🎒", title: "Koleksi & Hadiah", tag: "SEGERA HADIR", copy: "Tempat menyimpan item, lencana, dan hadiah petualangan.", href: "#koleksi", tone: "lounge-collection" }
];

export default function LoungePage() {
  return (
    <main className="lounge-shell">
      <header className="lounge-header">
        <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <nav className="lounge-nav"><span className="lounge-online"><i /> LOUNGE TERBUKA</span><Link href="/login">Masuk akun ↗</Link></nav>
        <ThemePicker />
      </header>

      <section className="lounge-welcome">
        <div>
          <span className="eyebrow">🌟 UNIVERSE LOUNGE · WORLD 001</span>
          <h1>Selamat datang,<br /><span className="gradient-text">Explorer!</span></h1>
          <p>Ini adalah tempat berkumpul sebelum petualangan dimulai. Pilih tujuanmu dan bersiap menjelajah.</p>
        </div>
        <div className="lounge-avatar-scene" aria-label="Avatar penjelajah di dunia Grisan">
          <span className="lounge-orbit orbit-one" /><span className="lounge-orbit orbit-two" />
          <span className="lounge-planet">🪐</span><span className="lounge-avatar">🧑‍🚀</span>
          <span className="lounge-star lounge-star-one">✦</span><span className="lounge-star lounge-star-two">✧</span>
          <span className="lounge-platform">EXPLORER BASE</span>
        </div>
      </section>

      <section className="lounge-playerbar" aria-label="Status pemain demo">
        <div className="lounge-player"><span className="lounge-avatar-small">🧑‍🚀</span><div><strong>Explorer Tamu</strong><small>Petualang baru · Mode demo</small></div></div>
        <div className="lounge-stat"><strong>Lv. 1</strong><small>LEVEL</small></div>
        <div className="lounge-stat"><strong>0 XP</strong><small>PENGALAMAN</small></div>
        <div className="lounge-stat"><strong>0 🪙</strong><small>KOIN</small></div>
      </section>

      <section className="lounge-destinations">
        <div className="lounge-section-heading"><div><span className="eyebrow">PILIH TUJUAN</span><h2>Mau ke mana hari ini?</h2></div><span className="lounge-section-note">DUNIA GRISAN</span></div>
        <div className="lounge-destination-grid">
          {destinations.map((item) => (
            <article className={`lounge-destination ${item.tone}`} key={item.title}>
              <div className="lounge-destination-top"><span className="lounge-destination-icon">{item.icon}</span><span className="lounge-tag">{item.tag}</span></div>
              <h3>{item.title}</h3><p>{item.copy}</p>
              {item.href === "/play" ? <Link className="lounge-enter" href={item.href}>Masuk arena <span>➜</span></Link> : <span className="lounge-soon">Area sedang disiapkan</span>}
            </article>
          ))}
        </div>
      </section>

      <section className="lounge-bottom-grid">
        <article className="lounge-quest"><span className="lounge-quest-icon">📜</span><div><span className="lounge-tag">MISI HARI INI</span><h3>Mulai petualangan pertamamu</h3><p>Selesaikan tantangan di Battle Arena untuk mencoba pengalaman belajar sambil bermain.</p><Link href="/play">Ambil tantangan →</Link></div></article>
        <article className="lounge-community"><span className="lounge-community-icon">🤝</span><div><span className="lounge-tag">KAWAN EXPLORER</span><h3>Ruang berkumpul</h3><p>Fitur teman dan multiplayer akan hadir setelah fondasi dunia siap.</p><span className="lounge-soon">MULTIPLAYER · TAHAP BERIKUTNYA</span></div></article>
      </section>

      <footer className="lounge-footer"><Link href="/">← Beranda Grisan Universe</Link><span>Mode prototipe · Progres belum disimpan</span></footer>
    </main>
  );
}
