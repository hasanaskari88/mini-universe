"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import MisiPulauWorld from "./world";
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
  const [hudPanel, setHudPanel] = useState<"map" | "help" | null>(null);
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
    <main className="misi-pulau-page misi-pulau-fullscreen">
      <header className="misi-pulau-topbar misi-pulau-floating-topbar"><Link href="/games">← HUB GAME</Link><strong>🏝️ MISI PULAU</strong><span>{loading?"MEMUAT":won?"MISI SELESAI":"JELAJAH BEBAS"}</span></header>
      {loading?<div className="misi-pulau-loading">Menyiapkan dunia pulau…</div>:null}{error?<div className="misi-pulau-toast" role="status">{error}</div>:null}{checkpointError?<div className="misi-pulau-toast" role="status">{checkpointError} <button type="button" onClick={retryCheckpoint}>SIMPAN LAGI</button></div>:null}
      {current&&layout?<section className="misi-pulau-fullscreen-stage"><MisiPulauWorld state={current} playerName="Penjelajah" onMove={direction=>void submitAction({type:"move",direction})} disabled={disabled}/>
        <div className="misi-pulau-hud-top"><div className="misi-pulau-hud-pill">🧑‍🚀 PENJELAJAH SOLO</div><div className="misi-pulau-hud-actions"><button type="button" aria-label="Buka peta mini" onClick={()=>setHudPanel(hudPanel==="map"?null:"map")}>🗺️</button><button type="button" aria-label="Petunjuk permainan" onClick={()=>setHudPanel(hudPanel==="help"?null:"help")}>❔</button></div></div>
        {hudPanel?<div className="misi-pulau-popup" role="dialog"><button className="misi-pulau-popup-close" type="button" onClick={()=>setHudPanel(null)} aria-label="Tutup">×</button>{hudPanel==="map"?<><strong>🗺️ PETA PULAU</strong><small>Posisi penjelajah dan tujuan</small><div className="misi-pulau-minimap">{Array.from({length:36},(_,i)=>{const x=i%6,y=Math.floor(i/6),wall=current.walls.some(([a,b])=>a===x&&b===y),gem=current.artifacts.some(a=>!a.collected&&a.x===x&&a.y===y),gate=[{x:0,y:2},{x:2,y:0},{x:5,y:3}].some(p=>p.x===x&&p.y===y),here=current.position.x===x&&current.position.y===y,exit=x===2&&y===2;return <span key={i} className={wall?"is-wall":here?"is-here":gem?"has-artifact":gate?"has-gate":exit?"is-exit":""}>{here?"🧑‍🚀":wall?"🌳":gem?"💎":gate?"🔒":exit?"🚪":""}</span>})}</div><small>🧑‍🚀 Kamu · 💎 Artefak · 🔒 Gerbang · 🚪 Keluar</small></>:<><strong>🎮 CARA BERMAIN</strong><p>Gunakan WASD, tombol panah, atau kontrol layar. Kumpulkan tiga artefak, jawab soal di gerbang, lalu temukan pintu keluar.</p></>}</div>:null}
        <div className="misi-pulau-hud-progress"><span>💎 ARTEFAK</span><b>{current.artifacts.filter(a=>a.collected).length}/3</b><div>{current.artifacts.map(a=><i key={a.id} className={a.collected?"is-collected":""}>{a.id==="bintang"?"⭐":a.id==="kompas"?"🧭":"🐚"}</i>)}</div></div>
        {current.challenge?<form className="misi-pulau-hud-challenge" onSubmit={e=>{e.preventDefault();const value=Number(answer);if(Number.isInteger(value)&&value>=0&&value<=1000){void submitAction({type:"answer",value});setAnswer("")}}}><small>🔐 GERBANG MATEMATIKA</small><strong>{current.challenge.question}</strong><div><input value={answer} onChange={e=>setAnswer(e.target.value.replace(/[^0-9]/g,"").slice(0,4))} inputMode="numeric" placeholder="Jawaban" aria-label="Jawaban matematika"/><button type="submit" disabled={disabled||!answer}>JAWAB</button></div></form>:<div className="misi-pulau-hud-controls"><button type="button" disabled={disabled} onClick={()=>void submitAction({type:"move",direction:"up"})}>↑</button><div><button type="button" disabled={disabled} onClick={()=>void submitAction({type:"move",direction:"left"})}>←</button><button type="button" disabled={disabled} onClick={()=>void submitAction({type:"move",direction:"down"})}>↓</button><button type="button" disabled={disabled} onClick={()=>void submitAction({type:"move",direction:"right"})}>→</button></div></div>}
        {won?<section className="misi-pulau-victory misi-pulau-victory-overlay"><span>🎉🏆🎉</span><h2>Hebat! Pulau Berhasil Dijelajahi!</h2><p>Tiga artefak terkumpul dan semua gerbang matematika terpecahkan.</p>{resultSaved?<strong>+{resultPoints} Poin Universe tercatat.</strong>:resultError?<p role="alert">{resultError} <button type="button" onClick={retryResult}>COBA SIMPAN POIN LAGI</button></p>:<small>Menyimpan hasil petualangan…</small>}<button type="button" onClick={()=>void startNewJourney()}>JELAJAHI PULAU LAGI</button><Link href="/games">KEMBALI KE HUB GAME</Link></section>:null}
        <div className="misi-pulau-hud-bottom"><span>{saving?"💾 MENYIMPAN CHECKPOINT":"🌴 JELAJAHI DAN TEMUKAN JALAN"}</span><span>CHECKPOINT #{checkpointVersion}</span></div>
      </section>:null}
    </main>
  );
}
