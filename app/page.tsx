import ThemePicker from "./components/theme-picker";

const features = [
  { icon: "⚔️", tag: "MAIN GAME", title: "Battle Arena", description: "Adu strategi dan jawab tantangan seru bersama teman. Setiap jawaban benar membawamu makin dekat ke kemenangan!", tone: "peach" },
  { icon: "🚀", tag: "EXPLORE", title: "Adventure World", description: "Jelajahi pulau-pulau ajaib, temukan kejutan, dan selesaikan misi belajar di setiap sudut semesta.", tone: "mint" },
  { icon: "🏆", tag: "COLLECT", title: "Level & Rewards", description: "Kumpulkan XP, naik level, buka hadiah, dan tunjukkan pencapaian petualanganmu.", tone: "lavender" }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Grisan Universe beranda">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>grisan universe<span className="brand-period">.</span></span>
        </a>
        <nav className="header-nav" aria-label="Navigasi utama">
          <a href="#dunia">Dunia</a>
          <a href="#fitur">Cara bermain</a>
          <a className="nav-pill" href="/play">Coba tanpa login ↗</a>
        </nav>
        <ThemePicker />
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy-wrap">
          <span className="eyebrow"><span className="eyebrow-sparkle">✦</span> TEMPAT PETUALANGAN DIMULAI</span>
          <h1 id="hero-title">Siap bermain,<br /><span className="gradient-text">siap jadi hebat!</span></h1>
          <p className="hero-copy">Masuk ke dunia penuh warna, tantangan, dan kejutan. Belajar bukan cuma duduk dan membaca — di Grisan Universe, setiap jawaban bisa jadi awal petualangan baru!</p>
          <div className="hero-actions">
            <a className="primary-link" href="/play">Mulai bermain gratis <span aria-hidden="true">➜</span></a>
            <a className="hero-note" href="/login">Sudah punya akun pemain? Masuk di sini</a>
            <span className="hero-note">🌟 Belajar • Bermain • Bertumbuh</span>
          </div>
          <div className="hero-stats" aria-label="Fitur utama">
            <span><b>🎮</b> Game seru</span><span><b>🧠</b> Asah pikiran</span><span><b>🤝</b> Main bersama</span>
          </div>
        </div>

        <div className="universe-scene" id="dunia" aria-label="Ilustrasi dunia Grisan Universe">
          <span className="scene-label">WELCOME, EXPLORER!</span>
          <span className="scene-star star-a">✦</span><span className="scene-star star-b">✧</span><span className="scene-star star-c">✦</span>
          <span className="cloud cloud-a" /><span className="cloud cloud-b" />
          <div className="rainbow-orbit" />
          <div className="planet planet-back" />
          <div className="planet planet-main"><span>☺</span><i /></div>
          <div className="planet planet-small">★</div>
          <div className="island"><span className="tree tree-one">🌳</span><span className="tree tree-two">🌴</span><span className="island-house">🏡</span></div>
          <div className="scene-bottom"><b>YOUR UNIVERSE</b><span>WORLD 001 · LET'S GO!</span></div>
        </div>
      </section>

      <section className="features-section" id="fitur" aria-labelledby="feature-title">
        <div className="section-intro"><span className="eyebrow">PILIH PETUALANGANMU</span><h2 id="feature-title">Banyak dunia, banyak keseruan!</h2><p>Setiap langkah punya cerita. Kamu mau mulai dari mana?</p></div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className={`feature-card ${feature.tone}`} key={feature.title}>
              <div className="feature-top"><span className="feature-icon" aria-hidden="true">{feature.icon}</span><span className="feature-tag">{feature.tag}</span></div>
              <h3>{feature.title}</h3><p>{feature.description}</p><span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>
      <section className="bottom-banner"><span className="banner-mascot">🪐</span><div><b>Petualangan hebat dimulai dari rasa ingin tahu!</b><p>Terus belajar, terus mencoba, dan temukan kejutan berikutnya.</p></div><span className="banner-sparkle">✦</span></section>
      <footer className="site-footer"><span>© 2026 grisan universe</span><span>Dunia kecil untuk mimpi dan ide yang besar ✨</span></footer>
    </main>
  );
}
