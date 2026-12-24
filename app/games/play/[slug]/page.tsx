"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type GameResult = {
  type: "grisan-universe:game-complete";
  slug: string;
  runId: string;
  points: number;
  score: number;
  correctCount: number;
  totalQuestions: number;
};

type SavedResult = {
  pointsAwarded: number;
  duplicate: boolean;
};

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default function UniverseGamePlayerPage() {
  const params = useParams<{ slug: string }>();
  const slug = String(params.slug ?? "");
  const [launch, setLaunch] = useState("");
  const safeLaunch = /^\/games\/[a-z0-9-]+\.html$/.test(launch) ? launch : "";

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("launch") ?? "";
    setLaunch(value);
  }, []);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const savingRef = useRef(false);
  const handledRunsRef = useRef<Set<string>>(new Set());
  const pendingRef = useRef<GameResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState<GameResult | null>(null);
  const [saved, setSaved] = useState<SavedResult | null>(null);
  const [notice, setNotice] = useState("");

  const saveResult = useCallback(async (result: GameResult) => {
    if (savingRef.current || handledRunsRef.current.has(result.runId)) return;
    savingRef.current = true;
    setSaved(null);
    pendingRef.current = result;
    setPending(result);
    setSaving(true);
    setNotice("");

    try {
      const supabase = createClient();
      const rpc = (supabase as unknown as {
        rpc: (name: string, args: Record<string, unknown>) => PromiseLike<{
          data: unknown;
          error: { message: string } | null;
        }>;
      }).rpc;
      const { data, error } = await rpc("record_universe_game_result", {
        p_game_slug: slug,
        p_run_id: result.runId,
        p_points: result.points,
        p_score: result.score,
        p_correct_count: result.correctCount,
        p_total_questions: result.totalQuestions,
      });
      if (error) throw error;

      const response = data as { pointsAwarded?: number; duplicate?: boolean } | null;
      handledRunsRef.current.add(result.runId);
      pendingRef.current = null;
      setPending(null);
      setSaved({
        pointsAwarded: Number(response?.pointsAwarded ?? result.points),
        duplicate: Boolean(response?.duplicate),
      });
      setNotice("Hasil permainan berhasil dicatat. Lanjutkan petualanganmu!");
    } catch {
      setNotice("Hasil belum tersimpan. Tekan Coba Simpan Lagi; permainan tidak perlu diulang.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }, [slug]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      const value = event.data as Partial<GameResult> | null;
      if (!value || value.type !== "grisan-universe:game-complete") return;
      if (value.slug !== slug || typeof value.runId !== "string" || !uuidPattern.test(value.runId)) return;
      if (![value.points, value.score, value.correctCount, value.totalQuestions].every(Number.isInteger)) return;
      void saveResult(value as GameResult);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [slug, saveResult]);

  return (
    <main style={{ minHeight: "100vh", background: "#10172b", color: "#fff", display: "flex", flexDirection: "column" }}>
      <header style={{ height: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", background: "#182441", gap: 12 }}>
        <Link href="/games" style={{ color: "#fff", fontWeight: 800, textDecoration: "none" }}>← HUB GAME</Link>
        <strong style={{ color: "#fcd34d", letterSpacing: 1 }}>GRISAN UNIVERSE</strong>
      </header>
      {safeLaunch ? (
        <iframe
          ref={iframeRef}
          title="Permainan Grisan Universe"
          src={safeLaunch}
          style={{ border: 0, width: "100%", height: "calc(100vh - 52px)", background: "#10172b" }}
          allow="autoplay; fullscreen"
        />
      ) : (
        <section style={{ padding: 24 }}>
          <p>Alamat permainan tidak valid.</p>
          <Link href="/games" style={{ color: "#fcd34d" }}>Kembali ke Hub Game</Link>
        </section>
      )}

      {notice && (
        <aside role="status" style={{ position: "fixed", zIndex: 20, left: 12, right: 12, bottom: 12, maxWidth: 520, margin: "0 auto", padding: 14, borderRadius: 16, background: saved ? "#14532d" : "#7c2d12", boxShadow: "0 8px 30px #0008" }}>
          <strong>{notice}</strong>
          {saved && <p style={{ margin: "6px 0 0" }}>+{saved.pointsAwarded} Poin Universe{saved.duplicate ? " · hasil sebelumnya sudah tercatat" : ""}</p>}
          {pending && !saving && !saved && (
            <button onClick={() => void saveResult(pending)} style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: "#fff", color: "#7c2d12", fontWeight: 800 }}>
              Coba Simpan Lagi
            </button>
          )}
        </aside>
      )}
    </main>
  );
}
