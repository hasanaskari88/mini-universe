"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type GameResult = {
  type: "grisan-universe:game-complete";
  slug: string;
  sessionId: string;
  answers: number[];
  score?: number;
};

type SavedResult = {
  pointsAwarded: number;
  duplicate: boolean;
  correctCount: number;
  totalQuestions: number;
};

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const launchBySlug: Record<string, string> = { "dikejar-macan": "/games/dikejar-macan.html", "charlie-sirkus-3d": "/games/sirkus-3d.html" };

export default function UniverseGamePlayerPage() {
  const params = useParams<{ slug: string }>();
  const slug = String(params.slug ?? "");
  const [launch, setLaunch] = useState("");
  const [roomReturnUrl, setRoomReturnUrl] = useState("/games");
  const safeLaunch = launchBySlug[slug] === launch ? launch : "";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setLaunch(params.get("launch") || launchBySlug[slug] || "");
    const roomId = params.get("roomId") ?? "";
    if (uuidPattern.test(roomId)) setRoomReturnUrl("/lounge");
  }, [slug]);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const savingRef = useRef(false);
  const handledSessionsRef = useRef<Set<string>>(new Set());
  const pendingRef = useRef<GameResult | null>(null);
  const activeSaveRef = useRef<Promise<boolean> | null>(null);
  const roundRequestsRef = useRef<Set<string>>(new Set());
  const [sessionId, setSessionId] = useState("");
  const [starting, setStarting] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState<GameResult | null>(null);
  const [saved, setSaved] = useState<SavedResult | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!safeLaunch || !slug) return;
    let active = true;
    setStarting(true);
    setSessionError("");
    setSessionId("");
    const start = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.functions.invoke("universe-games", {
          body: { action: "start", slug },
        });
        if (error || !data || data.error) throw new Error(data?.error || error?.message || "Sesi game belum dapat dimulai.");
        if (typeof data.sessionId !== "string" || !uuidPattern.test(data.sessionId)) {
          throw new Error("Sesi game dari server tidak valid.");
        }
        if (active) setSessionId(data.sessionId);
      } catch (error) {
        if (active) setSessionError(error instanceof Error ? error.message : "Sesi game belum dapat dimulai.");
      } finally {
        if (active) setStarting(false);
      }
    };
    void start();
    return () => { active = false; };
  }, [safeLaunch, slug]);

  const saveResult = useCallback(async (result: GameResult): Promise<boolean> => {
    if (savingRef.current) return false;
    if (handledSessionsRef.current.has(result.sessionId)) return true;
    savingRef.current = true;
    setSaved(null);
    pendingRef.current = result;
    setPending(result);
    setSaving(true);
    setNotice("");

    try {
      const supabase = createClient();
      const { data, error } = await supabase.functions.invoke("universe-games", {
        body: { action: "complete", sessionId: result.sessionId, answers: result.answers },
      });
      if (error || !data || data.error) throw new Error(data?.error || error?.message || "Hasil belum dapat disimpan.");
      const response = data.result as {
        pointsAwarded?: number;
        correctCount?: number;
        totalQuestions?: number;
        duplicate?: boolean;
      } | undefined;
      handledSessionsRef.current.add(result.sessionId);
      pendingRef.current = null;
      setPending(null);
      setSaved({
        pointsAwarded: Number(response?.pointsAwarded ?? 0),
        duplicate: Boolean(response?.duplicate),
        correctCount: Number(response?.correctCount ?? 0),
        totalQuestions: Number(response?.totalQuestions ?? result.answers.length),
      });
      setNotice("Poin permainan berhasil dicatat! Mau main lagi?");
      return true;
    } catch {
      setNotice("Hasil belum tersimpan. Tekan Coba Simpan Lagi; permainan tidak perlu diulang.");
      return false;
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }, []);

  const trackSave = useCallback((result: GameResult) => {
    const save = saveResult(result);
    activeSaveRef.current = save;
    void save.finally(() => {
      if (activeSaveRef.current === save) activeSaveRef.current = null;
    });
  }, [saveResult]);

  useEffect(() => {
    if (!sessionId) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      const value = event.data as { type?: string; slug?: string; sessionId?: string; answers?: unknown; score?: unknown; requestId?: string } | null;
      if (!value || typeof value !== "object") return;

      if (value.type === "grisan-universe:game-next-round") {
        if (value.slug !== slug || value.sessionId !== sessionId ||
            typeof value.requestId !== "string" || value.requestId.length > 100 || roundRequestsRef.current.has(value.requestId)) return;
        roundRequestsRef.current.add(value.requestId);
        void (async () => {
          try {
            const previousSave = activeSaveRef.current;
            if (previousSave) await previousSave;
            if (!handledSessionsRef.current.has(sessionId)) {
              throw new Error("Hasil ronde sebelumnya belum tersimpan.");
            }
            const supabase = createClient();
            const { data, error } = await supabase.functions.invoke("universe-games", {
              body: { action: "start", slug },
            });
            if (error || !data || data.error ||
                typeof data.sessionId !== "string" || !uuidPattern.test(data.sessionId)) {
              throw new Error(data?.error || error?.message || "Sesi ronde baru belum tersedia.");
            }
            setSessionId(data.sessionId);
            iframeRef.current?.contentWindow?.postMessage({
              type: "grisan-universe:game-session",
              slug,
              sessionId: data.sessionId,
              requestId: value.requestId,
            }, window.location.origin);
            setNotice("");
          } catch {
            iframeRef.current?.contentWindow?.postMessage({
              type: "grisan-universe:game-session-error",
              requestId: value.requestId,
            }, window.location.origin);
            setNotice("Ronde baru belum tersedia. Pastikan hasil sebelumnya tersimpan, lalu coba lagi.");
          } finally {
            roundRequestsRef.current.delete(value.requestId!);
          }
        })();
        return;
      }

      if (value.type !== "grisan-universe:game-complete") return;
      if (value.slug !== slug || value.sessionId !== sessionId) return;
      if (!Array.isArray(value.answers) || value.answers.length > 5 ||
          value.answers.some(answer => !Number.isInteger(answer) || answer < 0 || answer > 3)) return;
      if (value.score !== undefined && !Number.isInteger(value.score)) return;
      trackSave(value as GameResult);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [slug, sessionId, trackSave]);

  const sendSessionToGame = () => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "grisan-universe:game-session", slug, sessionId },
      window.location.origin
    );
  };

  return (
    <main style={{ minHeight: "100vh", background: "#10172b", color: "#fff", display: "flex", flexDirection: "column" }}>
      <header style={{ height: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", background: "#182441", gap: 12 }}>
        <Link href={roomReturnUrl} style={{ color: "#fff", fontWeight: 800, textDecoration: "none" }}>{roomReturnUrl === "/games" ? "← HUB GAME" : "← KEMBALI KE ROOM"}</Link>
        <strong style={{ color: "#fcd34d", letterSpacing: 1 }}>GRISAN UNIVERSE</strong>
      </header>
      {safeLaunch && sessionId ? (
        <iframe
          ref={iframeRef}
          title="Permainan Grisan Universe"
          src={safeLaunch}
          onLoad={sendSessionToGame}
          style={{ border: 0, width: "100%", height: "calc(100vh - 52px)", background: "#10172b" }}
          allow="autoplay; fullscreen"
        />
      ) : (
        <section role={sessionError ? "alert" : "status"} style={{ padding: 24 }}>
          <p>{sessionError || (safeLaunch ? (starting ? "Menyiapkan sesi permainan…" : "Sesi game belum tersedia.") : "Alamat permainan tidak valid.")}</p>
          {sessionError ? <button onClick={() => window.location.reload()} style={{ padding: "8px 12px", borderRadius: 10 }}>Coba lagi</button> : null}
          <p><Link href="/games" style={{ color: "#fcd34d" }}>Kembali ke Hub Game</Link></p>
        </section>
      )}

      {notice && (
        <aside role="status" style={{ position: "fixed", zIndex: 20, left: 12, right: 12, bottom: 12, maxWidth: 520, margin: "0 auto", padding: 14, borderRadius: 16, background: saved ? "#14532d" : "#7c2d12", boxShadow: "0 8px 30px #0008" }}>
          <strong>{notice}</strong>
          {saved && <p style={{ margin: "6px 0 0" }}>+{saved.pointsAwarded} Poin Universe · {saved.correctCount}/{saved.totalQuestions} benar{saved.duplicate ? " · hasil sebelumnya sudah tercatat" : ""}</p>}
          {pending && !saving && !saved && (
            <button onClick={() => trackSave(pending)} style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: "#fff", color: "#7c2d12", fontWeight: 800 }}>
              Coba Simpan Lagi
            </button>
          )}
        </aside>
      )}
    </main>
  );
}
