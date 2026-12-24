"use client";

import { useMemo, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function BroadcastComposer() {
  const supabase = useMemo(() => createClient(), []);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true);
    setStatus("");
    try {
      const { data, error } = await supabase.functions.invoke("universe-broadcast", { body: { text: message } });
      if (error || data?.error) {
        setStatus(data?.error || "Broadcast belum terkirim. Periksa koneksi lalu coba lagi.");
      } else {
        setText("");
        setStatus("Pengumuman berhasil dikirim ke halaman Universe yang sedang aktif.");
      }
    } catch {
      setStatus("Koneksi terputus. Pengumuman belum dapat dipastikan terkirim; periksa panel pemain sebelum mengirim ulang.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-broadcast-card">
      <h2>📢 Broadcast Universe</h2>
      <p>Kirim pengumuman singkat yang muncul di Lounge dan halaman Universe lain untuk pemain yang sedang online.</p>
      <form onSubmit={(event) => void send(event)}>
        <textarea value={text} onChange={(event) => setText(event.target.value.slice(0, 160))} maxLength={160} rows={3} placeholder="Tulis pengumuman untuk semua pemain…" aria-label="Isi pengumuman Universe" />
        <div><small>{text.length}/160 · tanpa tautan</small><button type="submit" disabled={busy || !text.trim()}>{busy ? "MENGIRIM…" : "KIRIM BROADCAST →"}</button></div>
      </form>
      {status ? <p className="admin-broadcast-status" role="status">{status}</p> : null}
    </section>
  );
}
