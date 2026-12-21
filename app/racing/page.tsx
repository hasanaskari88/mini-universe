"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Question = { prompt: string; choices: number[]; round: number; total: number };
type AnswerResult = {
  correct: boolean;
  gain: number;
  correctCount: number;
  boost: number;
  finished: boolean;
  points: number | null;
  hint: string;
  nextQuestion: Question | null;
};

export default function RacingPage() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [correct, setCorrect] = useState(0);
  const [boost, setBoost] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState<Question | null>(null);
  const [finished, setFinished] = useState(false);
  const [points, setPoints] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [error, setError] = useState("");
  const [lastGain, setLastGain] = useState(0);
  const supabase = useMemo(() => createClient(), []);
  const startedRef = useRef(false);

  const startRace = useCallback(async () => {
    setLoading(true); setError(""); setAuthRequired(false);
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) {
      setAuthRequired(true); setLoading(false); return;
    }
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", { body: { action: "start" } });
    if (invokeError || !data?.attemptId || !data?.question) {
      setError(data?.error || invokeError?.message || "Belum dapat memulai balapan. Coba lagi.");
      setLoading(false); return;
    }
    setAttemptId(data.attemptId);
    setQuestion(data.question as Question);
    setCorrect(0); setBoost(0); setAnswered(null); setFeedback("");
    setPendingQuestion(null); setFinished(false); setPoints(null); setLastGain(0);
    setLoading(false);
  }, [supabase]);

  useEffect(() => { if (startedRef.current) return; startedRef.current = true; void startRace(); }, [startRace]);

  async function answer(value: number) {
    if (!question || answered !== null || busy || finished) return;
    setBusy(true); setError("");
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", {
      body: { action: "answer", attemptId, choice: value, round: question.round },
    });
    if (invokeError || !data) {
      setError(data?.error || invokeError?.message || "Jawaban belum berhasil dikirim. Coba lagi.");
      setBusy(false); return;
    }
    if (data.error) {
      setError(data.error); setBusy(false); return;
    }
    const result = data as AnswerResult;
    setAnswered(value);
    setCorrect(result.correctCount);
    setBoost(result.boost);
    setLastGain(result.gain);
    setPendingQuestion(result.nextQuestion);
    setFinished(result.finished);
    setPoints(result.points);
    setFeedback(result.correct
      ? `Benar! +${result.gain} BOOST. ${result.hint}`
      : `Belum tepat, belum ada boost. ${result.hint}`);
    setBusy(false);
  }

  function next() {
    if (!pendingQuestion) return;
    setQuestion(pendingQuestion);
    setPendingQuestion(null);
    setAnswered(null);
    setFeedback("");
    setLastGain(0);
  }

  return (
    <main className="racing-page">
      <header className="racing-header">
        <Link className="brand" href="/lounge"><span className="brand-mark">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <Link className="racing-back" href="/lounge">← Kembali ke Lounge</Link>
      </header>
      <section className="racing-wrap">
        <div className="racing-title"><span className="eyebrow">🏁 ARCADE WORLD · SOLO RACE</span><h1>Grisan <span>Racing</span></h1><p>Jawab cepat dan tepat untuk mengisi BOOST. Setiap jawaban benar membuat kendaraanmu melesat!</p></div>
        <div className="race-scene" aria-label="Lintasan balap 3D bergaya kartun">
          <div className="race-sky"><span className="race-cloud cloud-one"/><span className="race-cloud cloud-two"/><span className="race-sun">☀</span></div>
          <div className="race-hill hill-one"/><div className="race-hill hill-two"/>
          <div className="race-track"><div className="track-stripe"/><div className="track-stripe stripe-two"/><div className="race-car" style={{ transform: `translateX(${Math.min(40, boost * .4)}px) translateY(${boost > 0 ? -Math.min(12, boost * .12) : 0}px)` }}>🏎️{boost >= 35 ? <i>🔥</i> : null}</div><div className="track-finish">🏁</div></div>
          <div className="race-scene-label"><span>WORLD 01</span><b>GREEN VALLEY CIRCUIT</b></div>
        </div>
        <div className="race-hud">
          <div className="race-stat"><small>PUTARAN</small><strong>{question ? question.round : "–"}/{question?.total ?? 8}</strong></div>
          <div className="race-stat"><small>JAWABAN BENAR</small><strong>{correct}</strong></div>
          <div className="race-stat boost-stat"><small>BOOST POWER</small><strong>{boost}%</strong><div className="boost-meter"><i style={{width: `${boost}%`}}/></div></div>
        </div>
        <section className="race-question-card">
          {loading ? <div className="race-finish-panel"><span className="finish-trophy">🏁</span><h2>Menyiapkan balapan…</h2><p>Memeriksa akun dan menyiapkan soal.</p></div>
          : authRequired ? <div className="race-finish-panel"><span className="finish-trophy">🔐</span><h2>Masuk untuk bermain</h2><p>Hasil balapan akan disimpan pada akun yang sedang kamu gunakan.</p><Link className="race-primary" href="/login">Masuk ke akun pemain →</Link></div>
          : error && !question ? <div className="race-finish-panel"><h2>Belum bisa memulai</h2><p>{error}</p><button className="race-primary" onClick={() => void startRace()}>Coba lagi</button></div>
          : finished ? <div className="race-finish-panel"><span className="finish-trophy">🏆</span><h2>Balapan selesai!</h2><p className="race-final-score">{correct} dari 8 jawaban benar</p><p>Boost terkumpul: <b>{boost}%</b>.</p><p className="race-final-score">+{points ?? 0} POIN</p><p>Poin sudah dicatat pada riwayat akunmu.</p><button className="race-primary" onClick={() => void startRace()}>Balapan lagi ↻</button></div>
          : question ? <>
            <div className="race-question-top"><span>🧠 PIT STOP MATEMATIKA</span><small>Perkalian & Pembagian · 1–10</small></div>
            <h2>{question.prompt}</h2>
            <p className="race-instruction">Pilih jawaban yang paling tepat untuk mendapatkan boost.</p>
            <div className="race-choices">{question.choices.map((choice, index) => <button key={`${question.round}-${choice}`} aria-label={`Jawaban ${choice}`} onClick={() => void answer(choice)} disabled={answered !== null || busy} className={answered !== null && feedback.startsWith("Benar") && choice === answered ? "is-right" : answered === choice ? "is-wrong" : ""}><span>{String.fromCharCode(65 + index)}</span>{choice}{answered === choice ? (feedback.startsWith("Benar") ? " ✓" : " ✕") : ""}</button>)}</div>
            {busy ? <p className="race-instruction">Memeriksa jawaban…</p> : null}
            {feedback ? <div className={feedback.startsWith("Benar") ? "race-feedback good" : "race-feedback"} role="status">{feedback}{lastGain > 0 ? <b> +{lastGain} BOOST</b> : null}<button className="race-primary" onClick={next} disabled={!pendingQuestion}>Lanjut balapan →</button></div> : null}
          </> : null}
          {error && question && !finished ? <p className="race-instruction" role="alert">{error}</p> : null}
        </section>
        <p className="race-demo-note">Mode solo · Pemain dan admin dapat mencoba. Jawaban diperiksa server dan poin dicatat pada akun yang digunakan.</p>
      </section>
    </main>
  );
}
