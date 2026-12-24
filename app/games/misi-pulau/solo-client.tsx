"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { applyMissionEvent, createMissionState, getMissionLayout, type MissionEvent, type MissionState } from "../../../lib/games/misi-pulau-core.mjs";
import { createMissionCheckpoint, restoreMissionCheckpoint, shouldSaveMissionCheckpoint } from "../../../lib/games/misi-pulau-checkpoint.mjs";
import { createSerialSaveQueue } from "../../../lib/games/serial-save-queue.mjs";

const RESULT_POINTS = 50;

export default function MisiPulauSoloClient() {
  const supabase = useMemo(() => createClient(), []);
  const [playerId, setPlayerId] = useState("");
  const [gameState, setGameState] = useState<MissionState | null>(null);
  const [loading, setLoading] = useState(true);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [checkpointError, setCheckpointError] = useState("");
  const [saving, setSaving] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);
  const [resultPoints, setResultPoints] = useState(0);
  const [resultError, setResultError] = useState("");
  const stateRef = useRef<MissionState | null>(null);
  const matchIdRef = useRef("");
  const saveQueueRef = useRef<((state: MissionState) => Promise<void>) | null>(null);
  const resultBusyRef = useRef(false);
  const savedResultRunIdRef = useRef("");
  // The run ID scopes result retries; stale replies cannot update the active journey.
  const aliveRef = useRef(true);
  const [checkpointVersion, setCheckpointVersion] = useState(0);
  const layout = useMemo(() => gameState ? getMissionLayout(gameState.matchId) : null, [gameState?.matchId]);

  const rpc = (supabase as unknown as {
    rpc: (name: string, args?: Record<string, unknown>) => PromiseLike<{
      data: unknown;
      error: { message: string } | null;
    }>;
  }).rpc.bind(supabase);

  const setState = useCallback((next: MissionState) => {
    stateRef.current = next;
    matchIdRef.current = next.matchId;
    setGameState(next);
  }, []);

  const saveCheckpoint = useCallback(async (state: MissionState) => {
    if (!saveQueueRef.current) {
      saveQueueRef.current = createSerialSaveQueue(async (checkpointState: MissionState) => {
        if (aliveRef.current) {
          setSaving(true);
          setCheckpointError("");
        }
        try {
          const checkpoint = createMissionCheckpoint(checkpointState);
          const { error: rpcError } = await rpc("save_misi_pulau_checkpoint", { p_checkpoint: checkpoint });
          if (rpcError) throw rpcError;
          if (aliveRef.current) setCheckpointVersion((value) => value + 1);
        } catch {
          if (aliveRef.current) setCheckpointError("Checkpoint belum tersimpan. Progres permainan tetap berjalan di halaman ini; tekan SIMPAN LAGI.");
        } finally {
          if (aliveRef.current) setSaving(false);
        }
      });
    }
    // Await this exact save, including earlier queued checkpoints. A caller never
    // reports completion while its checkpoint is still waiting behind another RPC.
    await saveQueueRef.current!(state);
  }, [supabase]);

  const saveResult = useCallback(async () => {
    const current = stateRef.current;
    if (!current || current.status !== "won" || savedResultRunIdRef.current === current.matchId || resultBusyRef.current) return;
    resultBusyRef.current = true;
    setResultError("");
    try {
      const { data, error: rpcError } = await rpc("record_universe_game_result", {
        p_game_slug: "misi-pulau",
        p_run_id: current.matchId,
        p_points: RESULT_POINTS,
        p_score: RESULT_POINTS,
        p_correct_count: 3,
        p_total_questions: 3,
      });
      if (rpcError) throw rpcError;
      savedResultRunIdRef.current = current.matchId;
      const response = data as { pointsAwarded?: number } | null;
      if (aliveRef.current && stateRef.current?.matchId === current.matchId) setResultSaved(true);
      if (aliveRef.current && stateRef.current?.matchId === current.matchId) setResultPoints(Number(response?.pointsAwarded ?? RESULT_POINTS));
    } catch {
      if (aliveRef.current) setResultError("Poin belum tersimpan. Tekan COBA SIMPAN POIN LAGI.");
    } finally {
      resultBusyRef.current = false;
    }
  }, [supabase]);

  useEffect(() => {
    aliveRef.current = true;
    let active = true;
    const initialize = async () => {
      try {
        const { data: auth, error: authError } = await supabase.auth.getUser();
        if (authError || !auth.user) throw new Error("Silakan masuk ke akun pemain untuk menyimpan progres.");
        if (!active) return;
        setPlayerId(auth.user.id);
        const { data: saved, error: loadError } = await rpc("get_misi_pulau_checkpoint");
        if (loadError) throw loadError;
        if (!active) return;
        const savedRecord = saved as { matchId?: string; checkpoint?: unknown } | null;
        if (savedRecord?.checkpoint) {
          const restored = restoreMissionCheckpoint(savedRecord.checkpoint, auth.user.id, createMissionState);
          if (savedRecord.matchId && savedRecord.matchId !== restored.matchId) throw new Error("Checkpoint tidak cocok dengan identitas permainan.");
          setState(restored);
        } else {
          const initial = createMissionState(crypto.randomUUID(), [auth.user.id]);
          setState(initial);
          await saveCheckpoint(initial);
        }
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Misi Pulau belum dapat dimuat.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void initialize();
    return () => { active = false; aliveRef.current = false; };
  }, [supabase, setState, saveCheckpoint]);

  useEffect(() => {
    if (gameState?.status === "won") void saveResult();
  }, [gameState?.status, saveResult]);

  const submitAction = async (action: MissionEvent["action"]) => {
    const current = stateRef.current;
    if (!current || current.status !== "playing" || current.challenge && action.type === "move") return;
    const event: MissionEvent = {
      matchId: current.matchId,
      seq: current.seq + 1,
      actorId: playerId,
      actionId: crypto.randomUUID(),
      action,
    };
    const applied = applyMissionEvent(current, event);
    if (!applied.ok) {
      if (applied.reason === "blocked") setError("Jalan tertutup pohon atau batas pulau. Pilih arah lain.");
      return;
    }
    setState(applied.state);
    setError("");
    if (shouldSaveMissionCheckpoint(current, applied.state)) await saveCheckpoint(applied.state);
  };

  const startNewJourney = async () => {
    if (!playerId) return;
    setResultSaved(false);
    setResultPoints(0);
    setResultError("");
    const fresh = createMissionState(crypto.randomUUID(), [playerId]);
    setState(fresh);
    await saveCheckpoint(fresh);
  };

  const retryResult = () => { void saveResult(); };
  const retryCheckpoint = () => { if (stateRef.current) void saveCheckpoint(stateRef.current); };
  const current = gameState;
  const won = current?.status === "won";
  const disabled = loading || !current || current.status !== "playing" || saving;

  return (
    <main className="misi-pulau-page">
      <header className="misi-pulau-topbar">
        <Link href="/games">← KEMBALI KE HUB GAME</Link>
        <strong>🏝️ MISI PULAU</strong>
        <span>{loading ? "MEMUAT" : won ? "MISI SELESAI" : "MODE SENDIRI"}</span>
      </header>
      <section className="misi-pulau-shell">
        <div className="misi-pulau-heading">
          <span>🌴 JELAJAH BEBAS</span>
          <h1>Petualangan Pulau Milikmu!</h1>
          <p>Jelajahi pulau dengan santai. Kumpulkan tiga artefak, pecahkan gerbang matematika, lalu temukan pintu keluar.</p>
        </div>
        <div className="misi-pulau-status">
          <span>🧑‍🚀 1 PEMAIN</span>
          <span>PROGRES CHECKPOINT</span>
          <span>{saving ? "MENYIMPAN…" : "TERSIMPAN SAAT TITIK PENTING"}</span>
        </div>
        {loading ? <div className="misi-pulau-panel">Menyiapkan petualanganmu…</div> : null}
        {error ? <div className="misi-pulau-error" role="status">{error}</div> : null}
        {checkpointError ? <div className="misi-pulau-error" role="status">{checkpointError} <button type="button" onClick={retryCheckpoint}>SIMPAN LAGI</button></div> : null}
        {current && layout ? (
          <>
            <div className="misi-pulau-players">
              <div className="misi-player is-turn"><span>🧑‍🚀</span><b>Penjelajah</b><small>GILIRANMU</small></div>
            </div>
            <div className="misi-pulau-game-layout">
              <section className="misi-pulau-board" aria-label="Peta Misi Pulau">
                {Array.from({ length: layout.size * layout.size }, (_, index) => {
                  const x = index % layout.size;
                  const y = Math.floor(index / layout.size);
                  const wall = layout.walls.some((point) => point.x === x && point.y === y);
                  const artifact = current.artifacts.find((item) => item.x === x && item.y === y && !item.collected);
                  const gate = layout.gates.find((item) => item.x === x && item.y === y);
                  const gateOpen = gate ? current.openedGates.includes(gate.id) : false;
                  const pawn = current.position.x === x && current.position.y === y;
                  const exit = layout.exit.x === x && layout.exit.y === y;
                  const content = pawn ? "🧑‍🚀" : wall ? "🌳" : artifact ? ({ bintang: "⭐", kompas: "🧭", mutiara: "🐚" } as Record<string, string>)[artifact.id] : gate ? (gateOpen ? "🟢" : "🔒") : exit ? "🚪" : "";
                  const classes = ["misi-tile", wall ? "is-wall" : "", artifact ? "has-artifact" : "", gate && !gateOpen ? "is-gate" : "", pawn ? "has-pawn" : "", exit ? "is-exit" : ""].filter(Boolean).join(" ");
                  return <div className={classes} key={index} aria-label={"Petak " + (x + 1) + "," + (y + 1)}>{content}</div>;
                })}
              </section>
              <aside className="misi-pulau-side">
                <div className="misi-pulau-turn"><small>MODE PETUALANGAN</small><strong>Penjelajah Tunggal</strong><span>Semua langkah menjadi giliranmu.</span></div>
                <div className="misi-pulau-artifacts">
                  <small>ARTEFAK TERKUMPUL</small>
                  <strong>{current.artifacts.filter((item) => item.collected).length} / 3</strong>
                  <div>{current.artifacts.map((item) => <span key={item.id} className={item.collected ? "is-collected" : ""}>{item.id === "bintang" ? "⭐" : item.id === "kompas" ? "🧭" : "🐚"}</span>)}</div>
                </div>
                {current.challenge ? (
                  <form className="misi-pulau-challenge" onSubmit={(event) => {
                    event.preventDefault();
                    const value = Number(answer);
                    if (Number.isInteger(value) && value >= 0 && value <= 1000) {
                      void submitAction({ type: "answer", value });
                      setAnswer("");
                    }
                  }}>
                    <small>🔐 PECAHKAN GERBANG</small>
                    <strong>{current.challenge.question}</strong>
                    <input value={answer} onChange={(event) => setAnswer(event.target.value.replace(/[^0-9]/g, "").slice(0, 4))} inputMode="numeric" placeholder="Jawabanmu" aria-label="Jawaban matematika" />
                    <button type="submit" disabled={disabled || answer === ""}>JAWAB</button>
                  </form>
                ) : (
                  <div className="misi-pulau-controls">
                    <small>KONTROL LANGKAH</small>
                    <div className="misi-direction-grid">
                      <button type="button" disabled={disabled} onClick={() => void submitAction({ type: "move", direction: "up" })}>↑</button>
                      <button type="button" disabled={disabled} onClick={() => void submitAction({ type: "move", direction: "left" })}>←</button>
                      <button type="button" disabled={disabled} onClick={() => void submitAction({ type: "move", direction: "down" })}>↓</button>
                      <button type="button" disabled={disabled} onClick={() => void submitAction({ type: "move", direction: "right" })}>→</button>
                    </div>
                  </div>
                )}
                <div className="misi-pulau-legend"><span>🌳 Rintangan</span><span>🔒 Gerbang</span><span>🚪 Pintu keluar</span></div>
              </aside>
            </div>
            {won ? (
              <section className="misi-pulau-victory">
                <span>🎉🏆🎉</span><h2>Hebat! Pulau Berhasil Dijelajahi!</h2>
                <p>Tiga artefak terkumpul dan semua gerbang matematika terpecahkan.</p>
                {resultSaved ? <strong>+{resultPoints} Poin Universe tercatat.</strong> : resultError ? <p role="alert">{resultError} <button type="button" onClick={retryResult}>COBA SIMPAN POIN LAGI</button></p> : <small>Menyimpan hasil petualangan…</small>}
                <button type="button" onClick={() => void startNewJourney()}>JELAJAHI PULAU LAGI</button>
                <Link href="/games">KEMBALI KE HUB GAME</Link>
              </section>
            ) : (
              <div className="misi-pulau-footer">
                Progres tersimpan pada checkpoint penting. Kamu bisa kembali lagi kapan saja.
                <span>BUKAN PENYIMPANAN SETIAP LANGKAH · CHECKPOINT #{checkpointVersion}</span>
              </div>
            )}
          </>
        ) : null}
      </section>
    </main>
  );
}
