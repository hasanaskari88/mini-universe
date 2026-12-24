"use client";

// The server registry is the single source of truth for active Hub Game entries.

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type CatalogGame = {
  slug: string;
  title: string;
  description: string | null;
  launch_path: string;
  icon: string | null;
  sort_order: number;
};

export default function GamesHubPage() {
  const [games, setGames] = useState<CatalogGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCatalog() {
      try {
        const supabase = createClient();
        const { data, error: invokeError } = await supabase.functions.invoke<{
          games?: CatalogGame[];
          error?: string;
        }>("universe-games", { body: { action: "catalog" } });

        if (invokeError) throw invokeError;
        if (data?.error) throw new Error(data.error);
        if (!Array.isArray(data?.games)) {
          throw new Error("Format katalog game belum valid.");
        }
        if (active) setGames(data.games);
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Katalog game belum dapat dimuat. Silakan coba lagi."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadCatalog();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="games-hub-page">
      <header className="games-hub-header">
        <Link href="/lounge" className="games-hub-back">← KEMBALI KE LOUNGE</Link>
        <span className="games-hub-brand">✦ GRISAN UNIVERSE</span>
      </header>
      <section className="games-hub-content">
        <div className="games-hub-intro">
          <span>🎮 PLAY ZONE</span><h1>Hub Game</h1>
          <p>Pilih petualanganmu. Semua permainan tambahan berada di satu katalog Universe.</p>
        </div>

        {loading && <p role="status" className="games-hub-note">Memuat katalog permainan…</p>}
        {!loading && error && (
          <p role="alert" className="games-hub-note">
            {error} Pastikan sudah masuk ke akun pemain, lalu muat ulang halaman.
          </p>
        )}
        {!loading && !error && games.length === 0 && (
          <p className="games-hub-note">Belum ada permainan aktif. Coba lagi nanti.</p>
        )}

        {!loading && !error && games.length > 0 && (
          <div className="games-hub-grid">
            {games.map((game) => {
              const safePath =
                game.launch_path.startsWith("/") && !game.launch_path.startsWith("//")
                  ? game.launch_path
                  : "/games";
              const theme = game.slug.includes("sirkus") ? "circus" : "jungle";
              const playPath = safePath === "/games/misi-pulau" ? "/lounge?game=misi-pulau" : `/games/play/${encodeURIComponent(game.slug)}?launch=${encodeURIComponent(safePath)}`;
              return (
                <article className={`games-hub-card games-hub-${theme}`} key={game.slug}>
                  <div className="games-hub-art" aria-hidden="true">
                    <span>{game.icon || "🎮"}</span>
                  </div>
                  <div className="games-hub-card-body">
                    <span className="games-hub-tag">GAME UNIVERSE</span>
                    <h2>{game.title}</h2>
                    <strong>Petualangan & tantangan</strong>
                    <p>{game.description || "Mainkan tantangan seru di Grisan Universe."}</p>
                    <Link className="games-hub-play" href={playPath}>
                      {game.slug === "misi-pulau" ? "MAIN BERSAMA" : "MAIN SEKARANG"} <span>→</span>
                    </Link>
                    {game.slug === "misi-pulau" ? (
                      <Link className="games-hub-play" href="/games/misi-pulau?solo=1">
                        JELAJAH SENDIRI <span>→</span>
                      </Link>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <p className="games-hub-note">
          Permainan berjalan langsung di browser. Hasil akhir dikirim sekali untuk dicatat
          pada Poin Universe dan Hall of Fame.
        </p>
      </section>
    </main>
  );
}
