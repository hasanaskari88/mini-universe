const features = [
  {
    icon: "⚔️",
    title: "Battle Arena",
    description:
      "Tantang kemampuanmu melalui permainan edukatif. Ketepatan dan pemahaman menjadi bagian dari strategi."
  },
  {
    icon: "🪐",
    title: "Adventure World",
    description:
      "Jelajahi dunia, temukan misi, dan selesaikan tantangan pembelajaran dalam perjalananmu."
  },
  {
    icon: "🏆",
    title: "Level & Rewards",
    description:
      "Kumpulkan pengalaman, tingkatkan level, dan raih penghargaan dari progres belajarmu."
  }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Mini Universe beranda">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>MINI UNIVERSE</span>
        </a>
        <span className="header-note">Educational Multiplayer World</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            A new world of learning
          </span>
          <h1 id="hero-title">
            Belajar lebih seru.
            <br />
            <span className="gradient-text">Jelajahi semesta.</span>
          </h1>
          <p className="hero-copy">
            Mini Universe adalah dunia permainan edukatif tempat belajar,
            petualangan, dan tantangan bertemu. Kembangkan kemampuanmu,
            selesaikan misi, dan raih pencapaian bersama pemain lain.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#fitur">Jelajahi konsep <span aria-hidden="true">↗</span></a>
            <a className="secondary-link" href="https://github.com/hasanaskari88/mini-universe">Lihat pengembangan</a>
          </div>
        </div>

        <div className="universe-card" aria-label="Ilustrasi planet Mini Universe">
          <span className="star star-one" aria-hidden="true">✦</span>
          <span className="star star-two" aria-hidden="true">✧</span>
          <span className="star star-three" aria-hidden="true">✧</span>
          <span className="star star-four" aria-hidden="true">✦</span>
          <div className="orbit" />
          <div className="orbit orbit-two" />
          <div className="planet" aria-hidden="true">✦</div>
          <div className="card-caption">
            <span>YOUR NEXT LEARNING ADVENTURE</span>
            <span>WORLD 001</span>
          </div>
        </div>
      </section>

      <section id="fitur" aria-labelledby="feature-title">
        <h2 className="section-heading" id="feature-title">Satu semesta, banyak kemungkinan</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <span>© 2026 Mini Universe</span>
        <span>Dibangun bertahap untuk pengalaman belajar yang menyenangkan.</span>
      </footer>
    </main>
  );
}
