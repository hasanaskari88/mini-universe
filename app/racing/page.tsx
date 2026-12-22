"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TouchEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import ThreeRacingScene from "../components/three-racing-scene";

type Question = { prompt: string; choices: number[]; round: number; total: number };
type AnswerResult = { correct: boolean; gain: number; correctCount: number; boost: number; finished: boolean; points: number | null; hint: string; nextQuestion: Question | null };

export default function RacingPage() {
  const supabase = useMemo(() => createClient(), []);
  const [grade, setGrade] = useState(3);
  const [question, setQuestion] = useState<Question | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [correct, setCorrect] = useState(0);
  const [boost, setBoost] = useState(0);
  const [boostMs, setBoostMs] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState<Question | null>(null);
  const [finished, setFinished] = useState(false);
  const [finishRun, setFinishRun] = useState(false);
  const [escaped, setEscaped] = useState(false);
  const [points, setPoints] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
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
  const failedRef = useRef(false);

  const startRace = useCallback(async () => {
    setLoading(true); setError(""); setAuthRequired(false);
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) { setAuthRequired(true); setLoading(false); return; }
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", { body: { action: "start", grade } });
    if (invokeError || !data?.attemptId || !data?.question) {
      setError(data?.error || invokeError?.message || "Belum dapat memulai balapan.");
      setLoading(false); return;
    }
    setAttemptId(data.attemptId); setQuestion(data.question as Question);
    setCorrect(0); setBoost(0); setBoostMs(0); setAnswered(null); setFeedback(""); setPendingQuestion(null);
    setFinished(false); setFinishRun(false); setEscaped(false); setPoints(null);
    setLane(1); setLives(3); setCoins(0); setDistanceScore(0); setGameOver(false);
    setQuizOpen(false); setPaused(false); setStarted(true); failedRef.current = false; setLoading(false);
  }, [grade, supabase]);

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
    if (boostMs <= 0 || paused || !started) return;
    const timer = window.setInterval(() => setBoostMs(value => Math.max(0, value - 100)), 100);
    return () => window.clearInterval(timer);
  }, [boostMs, paused, started]);

  async function answer(value: number) {
    if (!question || !quizOpen || answered !== null || busy || finished || gameOver) return;
    setBusy(true); setError("");
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", {
      body: { action: "answer", attemptId, choice: value, round: question.round },
    });
    if (invokeError || !data || data.error) {
      setError(data?.error || invokeError?.message || "Jawaban belum berhasil dikirim.");
      setBusy(false); return;
    }
    const result = data as AnswerResult;
    setAnswered(value); setCorrect(result.correctCount); setBoost(result.boost);
    if (result.boost >= 100 && boost < 100) setBoostMs(5000);
    setPendingQuestion(result.nextQuestion); setFinished(result.finished); setPoints(result.points);
    setFeedback((result.correct ? "Benar! BOOST bertambah " + result.gain + "%. " : "Belum tepat. ") + result.hint);
    setPaused(true); setBusy(false);
  }

  const loseLife = useCallback(() => {
    setLives(value => {
      const next = Math.max(0, value - 1);
      if (next === 0 && !failedRef.current) {
        failedRef.current = true; setGameOver(true); setPaused(true); setQuizOpen(false);
        void supabase.functions.invoke("racing-game", { body: { action: "fail", attemptId } });
      }
      return next;
    });
  }, [attemptId, supabase]);

  const openQuizGate = useCallback(() => {
    if (!finished && !gameOver && !quizOpen) { setQuizOpen(true); setPaused(true); }
  }, [finished, gameOver, quizOpen]);

  const finishRace = useCallback(() => {
    setFinishRun(false); setEscaped(true); setPaused(true);
  }, []);

  function nextSegment() {
    if (gameOver) return;
    setQuizOpen(false);
    if (finished) { setFinishRun(true); setPaused(false); return; }
    if (pendingQuestion) { setQuestion(pendingQuestion); setPendingQuestion(null); setAnswered(null); setFeedback(""); }
    setPaused(false);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current; touchStart.current = null;
    if (start === null || paused || gameOver || quizOpen) return;
    const dx = event.changedTouches[0].clientX - start;
    if (Math.abs(dx) < 28) return;
    setLane(value => Math.max(0, Math.min(2, value + (dx > 0 ? 1 : -1))));
  }

  const panelVisible = !started || loading || authRequired || quizOpen || gameOver || escaped || (finished && !finishRun) || (paused && started);
  const boostActive = boostMs > 0;

  return (
    <main className={`racing-page buto-page buto-playing ${started ? "buto-active" : "buto-idle"} ${panelVisible ? "buto-panel-visible" : ""} ${started && quizOpen && question && !gameOver && !escaped ? "buto-quiz-visible" : ""}`}>
      <Link className="buto-exit" href="/lounge" aria-label="Kembali ke Lounge">← Lounge</Link>
      <header className="racing-header">
        <Link className="brand" href="/lounge"><span className="brand-mark">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <Link className="racing-back" href="/lounge">← Kembali ke Lounge</Link>
      </header>
      <section className="racing-wrap buto-wrap">
        <div className="racing-title">
          <span className="eyebrow">🏁 GRISAN CIRCUIT · MATH RACE</span>
          <h1>GRISAN <span>CIRCUIT</span></h1>
          <p>Balapan, hindari rintangan, kumpulkan koin, dan jawab soal untuk mengisi BOOST!</p>
        </div>
        <div className="buto-scene-touch"
          onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={handleTouchEnd}>
          <ThreeRacingScene key={attemptId} lane={lane} boost={boostActive ? 100 : 0} paused={paused} stopped={gameOver || escaped} finishGate={finishRun}
            onHit={loseLife} onCoin={() => setCoins(value => value + 1)} onQuizGate={openQuizGate} onFinish={finishRace} />
        </div>
        {started && !quizOpen && !gameOver && !escaped && !paused ? (
          <div className="runner-controls buto-controls">
            <button onClick={() => setLane(value => Math.max(0, value - 1))} aria-label="Lajur kiri">←</button>
            <button onClick={() => setLane(value => Math.min(2, value + 1))} aria-label="Lajur kanan">→</button>
            <button onClick={() => setPaused(true)} aria-label="Jeda balapan">Ⅱ</button>
          </div>
        ) : null}
        <div className="race-hud buto-hud">
          <div className="race-stat"><small>SOAL</small><strong>{question ? question.round : 0}/5</strong></div>
          <div className="race-stat"><small>NYAWA</small><strong className="buto-hearts">{"❤️".repeat(lives)}{"🤍".repeat(3 - lives)}</strong></div>
          <div className="race-stat"><small>KOIN</small><strong>🪙 {coins}</strong></div>
          <div className="race-stat"><small>SKOR</small><strong>{distanceScore + coins * 10 + correct * 200}</strong></div>
          <div className="race-stat boost-stat"><small>BOOST</small><strong>{boost}%</strong><div className="boost-meter"><i style={{ width: boost + "%" }} /></div></div>
        </div>
        <section className="race-question-card buto-question-card">
          {loading ? <div className="race-finish-panel"><span className="finish-trophy">🏁</span><h2>Menyiapkan balapan…</h2><p>Menyiapkan lintasan dan soal.</p></div>
          : authRequired ? <div className="race-finish-panel"><span className="finish-trophy">🔐</span><h2>Masuk untuk bermain</h2><p>Hasil permainan akan disimpan pada akunmu.</p><Link className="race-primary" href="/login">Masuk ke akun pemain →</Link></div>
          : !started ? <div className="race-finish-panel buto-start-panel"><span className="finish-trophy">🏎️</span><h2>Siap balapan?</h2><p>Pilih kelas untuk memulai Grisan Circuit.</p>
              <div className="grade-picker" role="group" aria-label="Pilih kelas">{[3, 4, 5, 6].map(value => <button key={value} className={grade === value ? "selected" : ""} onClick={() => setGrade(value)}>Kelas {value}</button>)}</div>
              <div className="grade-hint">{grade === 3 ? "Perkalian & pembagian dasar" : grade === 4 ? "Operasi bilangan 1–10" : grade === 5 ? "Operasi bilangan sampai 12" : "Operasi bilangan sampai 15"}</div>
              <button className="race-primary" onClick={() => void startRace()}>MULAI BALAPAN →</button>{error ? <p role="alert" className="race-instruction">{error}</p> : null}</div>
          : gameOver ? <div className="race-finish-panel"><span className="finish-trophy">🏁</span><h2>Balapan selesai</h2><p>Rintangan menghentikan balapan kali ini. Coba lagi!</p><p className="race-final-score">{correct}/5 benar · {coins} koin</p><button className="race-primary" onClick={() => { setStarted(false); setQuestion(null); setError(""); }}>COBA LAGI ↻</button></div>
          : escaped ? <div className="race-finish-panel"><span className="finish-trophy">🏆</span><h2>FINISH!</h2><p className="race-final-score">{correct} dari 5 benar · Nilai {correct * 20}/100</p><p className="race-final-score">+{points ?? 0} POIN</p><p>{coins} koin terkumpul. Poin akun sudah dicatat.</p><button className="race-primary" onClick={() => { setStarted(false); setQuestion(null); setError(""); }}>BALAP LAGI ↻</button></div>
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
        <p className="race-demo-note">Kontrol: panah kiri/kanan atau A/D, tombol layar, dan swipe ke samping. Tekan P atau Esc untuk jeda.</p>
      </section>
    </main>
  );
}
