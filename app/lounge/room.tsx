"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import ThreeWorldScene from "../components/three-world-scene";

type RoomPlayer = { display_name: string; avatar_key: string };
const avatarIcon: Record<string,string> = { "explorer-01":"🧑‍🚀", "comet-02":"☄️", "leaf-03":"🌿", "star-04":"⭐" };

export default function LoungeRoom() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [player, setPlayer] = useState<RoomPlayer | null>(null);
  const [players, setPlayers] = useState<RoomPlayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let alive = true;
    const join = async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) { if (alive) { setSignedOut(true); setLoading(false); } return; }
      const { data: profile } = await supabase.from("game_profiles")
        .select("display_name,avatar_key").eq("id", auth.user.id).maybeSingle();
      if (!alive) return;
      const current = {
        display_name: profile?.display_name || "Explorer",
        avatar_key: profile?.avatar_key || "explorer-01",
      };
      setPlayer(current);
      const presenceKey = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : auth.user.id;
      channel = supabase.channel("grisan-lounge-main", { config: { presence: { key: presenceKey } } });
      channel.on("presence", { event: "sync" }, () => {
        const state = channel?.presenceState<RoomPlayer>();
        const online = Object.values(state || {}).flat().filter(Boolean);
        if (alive) setPlayers(online);
      });
      channel.subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel?.track(current);
          if (alive) setLoading(false);
        }
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          if (alive) setLoading(false);
        }
      });
    };
    void join();
    return () => { alive = false; if (channel) void supabase.removeChannel(channel); };
  }, [supabase]);

  function nudge(key: string) { window.dispatchEvent(new KeyboardEvent("keydown", { key })); window.setTimeout(() => window.dispatchEvent(new KeyboardEvent("keyup", { key })), 160); }

  if (signedOut) return <main className="lounge-gate"><div><h1>Masuk ke Lounge</h1><p>Gunakan akun pemain untuk bergabung dengan teman-teman.</p><Link href="/login">Masuk</Link></div></main>;

  return <main className="online-lounge">
    <header className="lounge-topbar">
      <Link href="/" className="lounge-brand">✦ GRISAN UNIVERSE</Link>
      <div className="lounge-online"><i/> {loading ? "MENGHUBUNGKAN" : players.length + " PEMAIN ONLINE"}</div>
      <Link className="lounge-profile" href="/profile">{player ? avatarIcon[player.avatar_key] || "🧑‍🚀" : "👤"}</Link>
    </header>
    <section className="lounge-room">
      <ThreeWorldScene players={players} onEnter={() => router.push("/racing")} />
      <div className="lounge-bottom lounge-game-controls">
        <div className="lounge-control-pad" aria-label="Kontrol gerak avatar">
          <button onClick={() => nudge("ArrowLeft")} aria-label="Bergerak kiri">←</button>
          <button onClick={() => nudge("ArrowUp")} aria-label="Bergerak maju">↑</button>
          <button onClick={() => nudge("ArrowDown")} aria-label="Bergerak mundur">↓</button>
          <button onClick={() => nudge("ArrowRight")} aria-label="Bergerak kanan">→</button>
        </div>
        <span className="lounge-hint">GERAKKAN AVATAR · DEKATI PORTAL BIRU · TEKAN E</span>
        <button className="lounge-enter" onClick={() => router.push("/racing")}>MASUK BALAPAN →</button>
      </div>
    </section>
  </main>;
}
