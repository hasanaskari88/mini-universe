"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TouchEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import ThreeRacingScene from "../components/three-racing-scene";
import { useRaceAudio } from "./use-race-audio";

type Question = { prompt: string; choices: number[]; round: number; total: number };
type AnswerResult = { correct: boolean; gain: number; correctCount: number; boost: number; finished: boolean; points: number | null; hint: string; nextQuestion: Question | null };
type RemoteKart = { playerId: string; lane: number; progress: number; gridPosition: number; boost: number; updatedAt: number };

export default function RacingPage() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const audio = useRaceAudio();
  const [grade, setGrade] = useState(3);
  const [roomId, setRoomId] = useState("");
  const [raceMode, setRaceMode] = useState(false);
  const [currentUserId, setCurrentUserId] = useState("");
  const [gridPosition, setGridPosition] = useState(1);
  const [raceProgress, setRaceProgress] = useState(0);
  const [remotePlayers, setRemotePlayers] = useState<RemoteKart[]>([]);
  const movementRef = useRef({ lane: 1, boost: 0, progress: 0, gridPosition: 1, paused: true });
  const [question, setQuestion] = useState<Question | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [correct, setCorrect] = useState(0);
  const [boost, setBoost] = useState(0);
  const [boostMs, setBoostMs] = useState(0);
  const [boostUsed, setBoostUsed] = useState(false);
  const [answered, setAnswered] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState<Question | null>(null);
  const [finished, setFinished] = useState(false);
  const [finishRun, setFinishRun] = useState(false);
  const [escaped, setEscaped] = useState(false);
  const [points, setPoints] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [leavingRoom, setLeavingRoom] = useState(false);
  const [roomExitError, setRoomExitError] = useState("");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [error, setError] = useState("");
  const [lane, setLane] = useState(1);
  const [started, setStarted] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [lives, setLives] = useState(3);
  const [coins, setCoins] = useState(0);
  const [distanceScore, setDistanceScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(true);
  const touchStart = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const livesRef = useRef(3);
  const autoStartRequested = useRef(false);
  const boostActive = boostMs > 0;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setRoomId(params.get("roomId") || "");
    setRaceMode(Boolean(params.get("roomId")));
    const roomGrade = Number(params.get("grade"));
    if ([3, 4, 5, 6].includes(roomGrade)) setGrade(roomGrade);
  }, []);

  const startRace = useCallback(async () => {
    if (audio.effectsEnabled || audio.musicEnabled) audio.unlock();
    setLoading(true); setError(""); setAuthRequired(false);
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) { setAuthRequired(true); setLoading(false); return; }
    setCurrentUserId(userData.user.id);
    const params = new URLSearchParams(window.location.search);
    const activeRoomId = params.get("roomId") || "";
    const roomGrade = Number(params.get("grade"));
    const activeGrade = activeRoomId && [3, 4, 5, 6].includes(roomGrade) ? roomGrade : grade;
    const officialRoomRace = Boolean(activeRoomId);
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", { body: officialRoomRace ? { action: "start_room", roomId: activeRoomId } : { action: "start", grade: activeGrade, ...(activeRoomId ? { roomId: activeRoomId } : {}) } });
    if (!invokeError && data?.attemptFinished && officialRoomRace) {
      router.replace("/lounge");
      setLoading(false);
      return;
    }
    if (invokeError || !data?.attemptId || !data?.question) {
      setError(data?.error || invokeError?.message || "Belum dapat memulai balapan.");
      setLoading(false); return;
    }
    if (officialRoomRace && data.startedAt) {
      const scheduledStart = Date.parse(data.startedAt);
      const waitMs = Math.max(0, Math.min(10000, scheduledStart - Date.now()));
      if (waitMs > 0) {
        setCountdown(Math.ceil(waitMs / 1000));
        await new Promise<void>(resolve => {
          const timer = window.setInterval(() => {
            const remaining = Math.max(0, scheduledStart - Date.now());
            setCountdown(Math.ceil(remaining / 1000));
            if (remaining <= 0) { window.clearInterval(timer); resolve(); }
          }, 100);
        });
      }
      setCountdown(null);
      const { data: activation, error: activationError } = await supabase.functions.invoke("racing-game", { body: { action: "activate_room", roomId: activeRoomId } });
      if (activationError || activation?.error) {
        setError(activation?.error || activationError?.message || "Balapan belum dapat diaktifkan.");
        setLoading(false); return;
      }
    }
    setAttemptId(data.attemptId); setQuestion(data.question as Question);
    if (officialRoomRace) {
      const position = Number(data.gridPosition || 1);
      setGridPosition(position);
      setLane((position - 1) % 3);
      setRemotePlayers([]);
    }
    setRaceProgress(0);
    setCorrect(Number(data.correctCount || 0)); setBoost(Number(data.boost || 0)); setBoostMs(0); setBoostUsed(false); setAnswered(null); setFeedback(""); setPendingQuestion(null);
    setFinished(false); setFinishRun(false); setEscaped(false); setPoints(null);
    if (!officialRoomRace) setLane(1);
    livesRef.current = 3; setLives(3); setCoins(0); setDistanceScore(0); setGameOver(false);
    setQuizOpen(false); setPaused(false); setStarted(true); audio.play("start"); setLoading(false);
  }, [audio, grade, supabase]);

  useEffect(() => {
    if (raceMode && roomId && !autoStartRequested.current) {
      autoStartRequested.current = true;
      void startRace();
    }
  }, [raceMode, roomId, startRace]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (!started || gameOver || escaped || quizOpen) return;
      if (event.key === "p" || event.key === "P" || event.key === "Escape") {
        event.preventDefault(); setPaused(value => !value); return;
      }
      if (paused) return;
      if (["ArrowLeft", "a", "A"].includes(event.key)) { event.preventDefault(); setLane(value => Math.max(0, value - 1)); }
      if (["ArrowRight", "d", "D"].includes(event.key)) { event.preventDefault(); setLane(value => Math.min(2, value + 1)); }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [started, gameOver, escaped, quizOpen, paused]);

  useEffect(() => {
    if (!started || paused || gameOver || escaped) return;
    const timer = window.setInterval(() => setDistanceScore(value => value + 12), 1000);
    return () => window.clearInterval(timer);
  }, [started, paused, gameOver, escaped]);

  useEffect(() => {
    if (started && !paused && !gameOver && !escaped && audio.musicEnabled) audio.startMusic();
    else audio.stopMusic();
    return () => audio.stopMusic();
  }, [started, paused, gameOver, escaped, audio.musicEnabled, audio.startMusic, audio.stopMusic]);

  useEffect(() => {
    movementRef.current = { lane, boost, progress: raceProgress, gridPosition, paused };
  }, [lane, boost, raceProgress, gridPosition, paused]);

  useEffect(() => {
    if (!started || paused || gameOver || escaped) return;
    const timer = window.setInterval(() => setRaceProgress(value => value + 0.25), 250);
    return () => window.clearInterval(timer);
  }, [started, paused, gameOver, escaped]);

  useEffect(() => {
    if (!started || !raceMode || !roomId || !currentUserId) return;
    let alive = true;
    let subscribed = false;
    let channel: ReturnType<typeof supabase.channel> | null = null;

    const connectRaceChannel = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (!alive) return;
      if (error || !session?.access_token) {
        setError("Sesi pemain belum siap untuk sinkronisasi balapan. Muat ulang jika posisi teman belum terlihat.");
        return;
      }

      // Bootstrap the player JWT before subscribing to the private kart channel.
      await supabase.realtime.setAuth(session.access_token);
      if (!alive) return;

      channel = supabase.channel("racing-room:" + roomId, { config: { private: true, broadcast: { self: false } } });
      channel.on("broadcast", { event: "kart_position" }, ({ payload }) => {
        if (!alive || !payload || typeof payload.playerId !== "string" || payload.playerId === currentUserId) return;
        const remote: RemoteKart = {
          playerId: payload.playerId,
          lane: Math.max(0, Math.min(2, Number(payload.lane) || 0)),
          progress: Math.max(0, Number(payload.progress) || 0),
          gridPosition: Math.max(1, Math.min(15, Number(payload.gridPosition) || 1)),
          boost: Math.max(0, Math.min(100, Number(payload.boost) || 0)),
          updatedAt: Date.now(),
        };
        setRemotePlayers(current => [...current.filter(item => item.playerId !== remote.playerId), remote]);
      });
      channel.subscribe(status => {
        if (!alive) return;
        subscribed = status === "SUBSCRIBED";
      });
    };

    void connectRaceChannel().catch(error => {
      if (alive) setError(error instanceof Error ? error.message : "Koneksi posisi pemain belum tersedia.");
    });

    const timer = window.setInterval(() => {
      const current = movementRef.current;
      if (!subscribed || !channel || current.paused) return;
      void channel.send({ type: "broadcast", event: "kart_position", payload: {
        playerId: currentUserId, lane: current.lane, progress: current.progress,
        gridPosition: current.gridPosition, boost: current.boost,
      } });
    }, 250);

    return () => {
      alive = false;
      subscribed = false;
      window.clearInterval(timer);
      if (channel) void supabase.removeChannel(channel);
      setRemotePlayers([]);
    };
  }, [started, raceMode, roomId, currentUserId, supabase]);

  useEffect(() => {
    if (!started || !raceMode) return;
    const timer = window.setInterval(() => {
      setRemotePlayers(current => current.filter(player => Date.now() - player.updatedAt < 3000));
    }, 1500);
    return () => window.clearInterval(timer);
  }, [started, raceMode]);

  useEffect(() => {
    if (!boostActive || paused || !started) return;
    const timer = window.setInterval(() => setBoostMs(value => Math.max(0, value - 100)), 100);
    return () => window.clearInterval(timer);
  }, [boostActive, paused, started]);

  async function answer(value: number) {
    if (!question || !quizOpen || answered !== null || busy || finished || gameOver) return;
    setBusy(true); setError("");
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", {
      body: { action: "answer", attemptId, choice: value, round: question.round },
    });
    if (invokeError || !data || data.error) {
      // The server may have committed the answer even if its response was lost.
      // Re-read only this player's attempt before allowing a retry.
      const { data: recovered, error: recoveryError } = await supabase.functions.invoke("racing-game", {
        body: { action: "resume", attemptId },
      });
      if (!recoveryError && recovered && !recovered.error) {
        setCorrect(Number(recovered.correctCount || 0));
        setBoost(Number(recovered.boost || 0));
        if (recovered.status === "active" && recovered.currentRound > question.round && recovered.question) {
          setQuestion(recovered.question as Question);
          setAnswered(null);
          setPendingQuestion(null);
          setFeedback("Jawaban sebelumnya sudah tersimpan. Lanjutkan ke soal berikutnya!");
          setError("");
          setPaused(true);
          setBusy(false);
          return;
        }
        if (recovered.status === "completed") {
          setFinished(true);
          setPoints(Number(recovered.points || 0));
          setPendingQuestion(null);
          setFeedback("Jawaban terakhir sudah tersimpan. Hasil balapan berhasil dicatat!");
          setError("");
          setPaused(true);
          setBusy(false);
          return;
        }
      }
      setError(data?.error || invokeError?.message || recoveryError?.message || "Jawaban belum berhasil dikirim. Coba lagi.");
      setBusy(false); return;
    }
    const result = data as AnswerResult;
    audio.play(result.correct ? "correct" : "wrong");
    setAnswered(value); setCorrect(result.correctCount); setBoost(result.boost);
    if (result.boost >= 100 && boost < 100) { setBoostMs(5000); setBoostUsed(true); audio.play("boost"); }
    setPendingQuestion(result.nextQuestion); setFinished(result.finished); setPoints(result.points);
    setFeedback((result.correct ? "Benar! BOOST bertambah " + result.gain + "%. " : "Belum tepat. ") + result.hint);
    setPaused(true); setBusy(false);
  }

  const loseLife = useCallback(() => {
    // Track-obstacle contact costs a shield, never ends a run by itself.
    if (livesRef.current <= 0) return;
    audio.play("hit");
    const next = Math.max(0, livesRef.current - 1);
    livesRef.current = next;
    setLives(next);
  }, [audio]);

  async function leaveCurrentRoom() {
    if (!roomId || leavingRoom) return;
    const confirmed = window.confirm("Keluar dari room ini? Jika balapan sedang berlangsung, attempt akan dicatat belum selesai. Kamu bisa langsung bergabung ke room teman setelah keluar.");
    if (!confirmed) return;
    setLeavingRoom(true);
    setRoomExitError("");
    const { data, error: invokeError } = await supabase.functions.invoke("racing-lobby", {
      body: { action: "leave", roomId },
    });
    if (invokeError || data?.error || data?.left !== true) {
      setRoomExitError(data?.error || invokeError?.message || "Belum dapat keluar dari room. Coba lagi.");
      setLeavingRoom(false);
      return;
    }
    router.replace("/lounge");
  }

  async function navigateToLounge() {
    if (leavingRoom) return;
    if (roomId) {
      if (finished) { router.push("/lounge"); return; }
      await leaveCurrentRoom();
      return;
    }
    if (attemptId && started && !finished) {
      const confirmed = window.confirm("Keluar dari balapan ini? Progres yang belum selesai akan dicatat sebagai belum selesai.");
      if (!confirmed) return;
      setLeavingRoom(true);
      setRoomExitError("");
      const { data, error: invokeError } = await supabase.functions.invoke("racing-game", {
        body: { action: "fail", attemptId },
      });
      if (invokeError || data?.error) {
        setRoomExitError(data?.error || invokeError?.message || "Balapan belum dapat ditutup. Coba lagi.");
        setLeavingRoom(false);
        return;
      }
      setLeavingRoom(false);
    }
    router.push("/lounge");
  }

  const openQuizGate = useCallback(() => {
    if (!finished && !gameOver && !quizOpen) { audio.play("gate"); setQuizOpen(true); setPaused(true); }
  }, [audio, finished, gameOver, quizOpen]);

  const openBoostQuestion = useCallback(() => {
    if (!started || paused || finished || gameOver || escaped || quizOpen || !question || answered !== null || busy) return;
    audio.play("gate");
    setQuizOpen(true);
    setPaused(true);
  }, [audio, answered, busy, escaped, finished, gameOver, paused, question, quizOpen, started]);

  const finishRace = useCallback(() => {
    audio.play("finish");
    setFinishRun(false); setEscaped(true); setPaused(true);
  }, [audio]);

  function nextSegment() {
    if (gameOver) return;
    setQuizOpen(false);
    if (finished) { setFinishRun(true); setPaused(false); return; }
    if (pendingQuestion) { setQuestion(pendingQuestion); setPendingQuestion(null); setAnswered(null); setFeedback(""); }
    setPaused(false);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current; touchStart.current = null;
    const startY = touchStartY.current; touchStartY.current = null;
    if (start === null || paused || gameOver || quizOpen) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start;
    const dy = touch.clientY - (startY ?? touch.clientY);
    if (Math.abs(dx) > 18 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      setLane(value => Math.max(0, Math.min(2, value + (dx > 0 ? 1 : -1))));
      return;
    }
    // Tap the left or right side of the track to steer; the center stays neutral.
    if (Math.abs(dx) <= 18 && Math.abs(dy) <= 22) {
      const bounds = event.currentTarget.getBoundingClientRect();
      const side = (start - bounds.left) / Math.max(1, bounds.width);
      if (side <= 0.42) setLane(value => Math.max(0, value - 1));
      else if (side >= 0.58) setLane(value => Math.min(2, value + 1));
    }
  }

  const panelVisible = !started || loading || authRequired || quizOpen || gameOver || escaped || (finished && !finishRun) || (paused && started);

  return (
    <main className={`racing-page buto-page buto-playing ${started ? "buto-active" : "buto-idle"} ${panelVisible ? "buto-panel-visible" : ""} ${started && quizOpen && question && !gameOver && !escaped ? "buto-quiz-visible" : ""}`}>
      {roomId ? (
        <>
          <button type="button" className="buto-exit buto-room-exit" onClick={() => void leaveCurrentRoom()} disabled={leavingRoom}>
            {leavingRoom ? "KELUAR..." : "↩ KELUAR ROOM"}
          </button>
        </>
      ) : <Link className="buto-exit" href="/lounge" onClick={event => { event.preventDefault(); void navigateToLounge(); }} aria-label="Kembali ke Lounge">← Lounge</Link>}
      {roomExitError ? <div className="buto-room-exit-error" role="alert">{roomExitError}</div> : null}
      <header className="racing-header">
        <Link className="brand" href="/lounge" onClick={event => { event.preventDefault(); void navigateToLounge(); }}><span className="brand-mark">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <Link className="racing-back" href="/lounge" onClick={event => { event.preventDefault(); void navigateToLounge(); }}>← Kembali ke Lounge</Link>
      </header>
      <section className="racing-wrap buto-wrap">
        <div className="racing-title">
          <span className="eyebrow">🏁 GRISAN CIRCUIT · {raceMode ? "BALAPAN ROOM" : roomId ? "BALAPAN ROOM" : "MATH RACE"}</span>
          <h1>GRISAN <span>CIRCUIT</span></h1>
          <p>{raceMode ? "Balapan bersama teman! Semua pemain memulai dari countdown yang sama." : roomId ? "Balapan bersama teman! Posisi awal diacak oleh server." : "Balapan, hindari rintangan, kumpulkan koin, dan jawab soal untuk mengisi BOOST!"}</p>
        </div>
        <div className="buto-scene-touch"
          onTouchStart={event => {
            if ((event.target as HTMLElement).closest("button")) return;
            touchStart.current = event.touches[0].clientX;
            touchStartY.current = event.touches[0].clientY;
          }}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null; touchStartY.current = null; }}>
          <ThreeRacingScene key={attemptId} lane={lane} boost={boostActive ? 100 : 0} paused={paused} stopped={gameOver || escaped} finishGate={finishRun} roomRace={raceMode} remotePlayers={remotePlayers} localGridPosition={gridPosition}
            onHit={loseLife} onCoin={() => { setCoins(value => value + 1); audio.play("coin"); }} onQuizGate={openQuizGate} onFinish={finishRace} />
          <div className="race-audio-controls" aria-label="Pengaturan audio balapan">
            <button type="button" className="race-audio-toggle" onClick={audio.toggleEffects} aria-pressed={audio.effectsEnabled} title="Nyalakan atau matikan efek suara">
              {audio.effectsEnabled ? "🔊 Efek ON" : "🔇 Efek OFF"}
            </button>
            <button type="button" className="race-audio-toggle" onClick={audio.toggleMusic} aria-pressed={audio.musicEnabled} title="Nyalakan atau matikan musik latar">
              {audio.musicEnabled ? "🎵 Musik ON" : "🎵 Musik OFF"}
            </button>
          </div>
        </div>
        {started && !quizOpen && !gameOver && !escaped && !paused ? (
          <>
            <button className="buto-boost-button" onClick={openBoostQuestion} disabled={answered !== null || busy || finished} aria-label="Buka soal untuk mengisi BOOST">
              ⚡ BOOST <small>JAWAB SOAL</small>
            </button>
            <div className="runner-controls buto-controls">
              <button onClick={() => setPaused(true)} aria-label="Jeda balapan" title="Jeda balapan">Ⅱ</button>
            </div>
          </>
        ) : null}
        <div className="race-hud buto-hud">
          <div className="race-stat"><small>RONDE</small><strong>{question ? question.round : 0}/5</strong></div>
          <div className="race-stat"><small>PELINDUNG</small><strong className="buto-hearts">{"❤️".repeat(lives)}{"🤍".repeat(3 - lives)}</strong></div>
          <div className="race-stat"><small>KOIN SESI</small><strong>🪙 {coins}</strong></div>
          <div className="race-stat"><small>SKOR SESI</small><strong>{distanceScore + coins * 10 + correct * 200}</strong></div>
          <div className="race-stat"><small>POIN AKUN</small><strong>{points === null ? "—" : points}</strong></div>
          <div className="race-stat boost-stat"><small>BOOST {boostUsed ? (boostActive ? "AKTIF" : "TERPAKAI") : ""}</small><strong>{boostUsed ? (boostActive ? Math.ceil(boostMs / 1000) + "s" : "0%") : boost + "%"}</strong><div className="boost-meter"><i style={{ width: (boostUsed ? boostMs / 50 : boost) + "%" }} /></div></div>
        </div>
        <section className="race-question-card buto-question-card">
          {loading ? <div className="race-finish-panel"><span className="finish-trophy">🏁</span><h2>Menyiapkan balapan…</h2><p>Menyiapkan lintasan dan soal.</p></div>
          : authRequired ? <div className="race-finish-panel"><span className="finish-trophy">🔐</span><h2>Masuk untuk bermain</h2><p>Hasil permainan akan disimpan pada akunmu.</p><Link className="race-primary" href="/login">Masuk ke akun pemain →</Link></div>
          : !started ? <div className="race-finish-panel buto-start-panel"><span className="finish-trophy">🏎️</span><h2>{raceMode ? "Menyiapkan balapan bersama..." : roomId ? "Menyiapkan balapan bersama..." : "Siap balapan?"}</h2><p>{raceMode ? countdown !== null ? `Balapan dimulai dalam ${countdown}...` : "Menghubungkan pemain dan menyelaraskan countdown." : roomId ? "Menghubungkan pemain dan menyelaraskan countdown." : "Pilih kelas untuk memulai Grisan Circuit."}</p>
              {!roomId ? <div className="grade-picker" role="group" aria-label="Pilih kelas">{[3, 4, 5, 6].map(value => <button key={value} className={grade === value ? "selected" : ""} onClick={() => setGrade(value)}>Kelas {value}</button>)}</div> : <div className="grade-hint">Kelas room: {grade}</div>}
              <div className="grade-hint">{"Perkalian & pembagian dasar · angka 1–10 · hasil maksimal 100"}</div>
              <button className="race-primary" onClick={() => void startRace()}>MULAI BALAPAN →</button>{error ? <p role="alert" className="race-instruction">{error}</p> : null}</div>
          : gameOver ? <div className="race-finish-panel"><span className="finish-trophy">🏁</span><h2>Balapan selesai</h2><p>Pelindung habis karena rintangan. Balapan tetap dapat dilanjutkan sampai lima soal selesai.</p><p className="race-final-score">{correct}/5 benar · {coins} koin</p>{roomId ? <Link className="race-primary" href="/lounge">KEMBALI KE ROOM →</Link> : <button className="race-primary" onClick={() => { setStarted(false); setQuestion(null); setError(""); }}>COBA LAGI ↻</button>}</div>
          : escaped ? <div className="race-finish-panel"><span className="finish-trophy">🏆</span><h2>FINISH!</h2><p className="race-final-score">{correct} dari 5 benar · Nilai {correct * 20}/100</p><p className="race-final-score">+{points ?? 0} POIN</p><p>{coins} koin terkumpul. Poin akun sudah dicatat.</p>{roomId ? <Link className="race-primary" href="/lounge">BALAPAN SELESAI · LIHAT HASIL →</Link> : <button className="race-primary" onClick={() => { setStarted(false); setQuestion(null); setError(""); }}>BALAP LAGI ↻</button>}</div>
          : paused && !quizOpen ? <div className="race-finish-panel"><span className="finish-trophy">⏸️</span><h2>Balapan dijeda</h2><p>Lintasan berhenti sementara. Tekan lanjut saat siap.</p><button className="race-primary" onClick={() => setPaused(false)}>LANJUTKAN BALAPAN →</button></div>
          : finished && !quizOpen && !finishRun ? <div className="race-finish-panel"><span className="finish-trophy">🏁</span><h2>Gerbang finish sudah dekat!</h2><p>{correct}/5 jawaban benar · Nilai {correct * 20}/100</p><p>Hadapi lintasan terakhir.</p><button className="race-primary" onClick={nextSegment}>MENUJU FINISH →</button></div>
          : quizOpen && question ? <>
              <div className="race-question-top"><span>⭐ SOAL {question.round}/5</span><small>Berhitung · Kelas {grade}</small></div>
              <h2>{question.prompt}</h2><p className="race-instruction">Jawab tepat untuk mengisi BOOST!</p>
              <div className="race-choices">{question.choices.map((choice, index) => <button key={question.round + "-" + choice} onClick={() => void answer(choice)} disabled={answered !== null || busy}
                className={answered !== null && choice === answered ? (feedback.startsWith("Benar") ? "is-right" : "is-wrong") : ""}>
                <span>{String.fromCharCode(65 + index)}</span>{choice}{answered === choice ? (feedback.startsWith("Benar") ? " ✓" : " ✕") : ""}
              </button>)}</div>
              {busy ? <p className="race-instruction">Memeriksa jawaban…</p> : null}
              {feedback ? <div className={feedback.startsWith("Benar") ? "race-feedback good" : "race-feedback"} role="status"><p>{feedback}</p>
                {pendingQuestion ? <button className="race-primary" onClick={nextSegment}>LANJUT BALAPAN →</button> : finished ? <button className="race-primary" onClick={nextSegment}>MENUJU FINISH →</button> : null}
              </div> : null}
              {error ? <p className="race-instruction" role="alert">{error}</p> : null}
            </> : null}
        </section>
        <p className="race-demo-note">Kontrol: sentuh sisi kiri/kanan lintasan atau swipe ke samping; keyboard panah/A-D juga berfungsi. Jeda lewat tombol II, P, atau Esc.</p>
      </section>
    </main>
  );
}
