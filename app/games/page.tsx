"use client";

import Link from "next/link";

const games = [
  { href: "/games/dikejar-macan.html", title: "Dikejar Macan", subtitle: "3D Runner & Kuis", description: "Lari, hindari rintangan, dan selesaikan tantangan kuis sambil dikejar macan.", emoji: "🐯", theme: "jungle", tag: "PETUALANGAN" },
  { href: "/games/sirkus-3d.html", title: "Charlie Sirkus 3D", subtitle: "Perkalian Dasar", description: "Masuk ke arena sirkus, lewati rintangan, dan latih perkalian dasar.", emoji: "🎪", theme: "circus", tag: "MATEMATIKA" },
];

export default function GamesHubPage() {
  return (
    <main className="games-hub-page">
      <header className="games-hub-header">
        <Link href="/lounge" className="games-hub-back">← KEMBALI KE LOUNGE</Link>
        <span className="games-hub-brand">✦ GRISAN UNIVERSE</span>
      </header>
      <section className="games-hub-content">
        <div className="games-hub-intro">
          <span>🎮 PLAY ZONE</span><h1>Hub Game</h1>
          <p>Pilih petualanganmu. Semua permainan bisa dibuka langsung tanpa mengubah room balapan.</p>
        </div>
        <div className="games-hub-grid">
          {games.map((game) => (
            <article className={`games-hub-card games-hub-${game.theme}`} key={game.href}>
              <div className="games-hub-art" aria-hidden="true"><span>{game.emoji}</span></div>
              <div className="games-hub-card-body">
                <span className="games-hub-tag">{game.tag}</span><h2>{game.title}</h2>
                <strong>{game.subtitle}</strong><p>{game.description}</p>
                <Link className="games-hub-play" href={game.href}>MAIN SEKARANG <span>→</span></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="games-hub-note">Game tambahan ini berjalan mandiri. Skor dan progresnya belum masuk ke riwayat balapan atau leaderboard Grisan Circuit.</p>
      </section>
    </main>
  );
}
