"use client";

import { useEffect, useMemo, useState } from "react";
import type { RealtimeChannel, Session } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

type Announcement = {
  id: string;
  senderId: string;
  displayName: string;
  text: string;
  createdAt: string;
};

export default function UniverseBroadcast() {
  const supabase = useMemo(() => createClient(), []);
  const [open, setOpen] = useState(false);
  const [connected, setConnected] = useState(false);
  const [latest, setLatest] = useState<Announcement | null>(null);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let alive = true;
    let channel: RealtimeChannel | null = null;
    let connecting = false;

    const disconnect = () => {
      if (channel) void supabase.removeChannel(channel);
      channel = null;
      setConnected(false);
    };

    const connect = async (session: Session | null) => {
      if (!session) { disconnect(); return; }
      if (channel || connecting) return;
      connecting = true;
      try {
        await supabase.realtime.setAuth(session.access_token);
        if (!alive || channel) return;
        const next = supabase.channel("universe:announcements", {
          config: { private: true, broadcast: { self: false } },
        });
        next.on("broadcast", { event: "announcement" }, ({ payload }) => {
          if (!alive || !payload || typeof payload.text !== "string") return;
          const text = payload.text.trim().slice(0, 160);
          if (!text) return;
          const incoming: Announcement = {
            id: typeof payload.id === "string" ? payload.id : crypto.randomUUID(),
            senderId: typeof payload.senderId === "string" ? payload.senderId : "",
            displayName: typeof payload.displayName === "string" ? payload.displayName.slice(0, 40) : "Universe",
            text,
            createdAt: typeof payload.createdAt === "string" ? payload.createdAt : new Date().toISOString(),
          };
          setLatest(incoming);
          setUnread((value) => value + 1);
          setOpen(true);
        });
        channel = next;
        next.subscribe((status) => {
          if (!alive) return;
          setConnected(status === "SUBSCRIBED");
          if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
            if (channel === next) channel = null;
          }
        });
      } finally {
        connecting = false;
      }
    };

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) void connect(session);
      else disconnect();
    });
    void supabase.auth.getSession().then(({ data }) => connect(data.session));

    return () => {
      alive = false;
      authListener.subscription.unsubscribe();
      disconnect();
    };
  }, [supabase]);

  return (
    <div className="universe-broadcast-widget">
      <button
        type="button"
        className="universe-broadcast-trigger"
        aria-label="Buka pengumuman Universe"
        aria-expanded={open}
        onClick={() => { setOpen((value) => !value); setUnread(0); }}
      >
        📢{unread > 0 ? <span className="universe-broadcast-count">{Math.min(unread, 9)}{unread > 9 ? "+" : ""}</span> : null}
      </button>
      {open ? (
        <section className="universe-broadcast-panel" aria-label="Pengumuman Universe">
          <header><strong>📢 PENGUMUMAN UNIVERSE</strong><button type="button" onClick={() => setOpen(false)} aria-label="Tutup pengumuman">×</button></header>
          {latest ? <article><b>{latest.displayName}</b><p>{latest.text}</p><small>{new Date(latest.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</small></article> : <p className="universe-broadcast-empty">Belum ada pengumuman baru. Pengumuman akan muncul di sini saat dikirim.</p>}
          <footer>{connected ? "Terhubung · pesan sementara" : "Menyambungkan pengumuman…"}</footer>
        </section>
      ) : null}
    </div>
  );
}
