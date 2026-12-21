"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import ThreeRacingScene from "../components/three-racing-scene";

type Question = { prompt: string; choices: number[]; round: number; total: number };
type AnswerResult = { correct: boolean; gain: number; correctCount: number; boost: number; finished: boolean; points: number | null; hint: string; nextQuestion: Question | null };

export default function RacingPage() {
  const [grade, setGrade] = useState(3);
  const [question, setQuestion] = useState<Question | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [correct, setCorrect] = useState(0);
  const [boost, setBoost] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState<Question | null>(null);
  const [finished, setFinished] = useState(false);
  const [points, setPoints] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [error, setError] = useState("");
  const [lastGain, setLastGain] = useState(0);
  const [lane, setLane] = useState(1);
  const [started, setStarted] = useState(false);\n  const [escaped, setEscaped] = useState(false);
  const supabase = useMemo(() => createClient(), []);

  const startRace = useCallback(async () => {
    setLoading(true); setError(""); setAuthRequired(false);
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) { setAuthRequired(true); setLoading(false); return; }
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", { body: { action: "start", grade } });
    if (invokeError || !data?.attemptId || !data?.question) {
      setError(data?.error || invokeError?.message || "Belum dapat memulai petualangan. Coba lagi.");
      setLoading(false); return;
    }
    setAttemptId(data.attemptId); setQuestion(data.question as Question);
    setCorrect(0); setBoost(0); setAnswered(null); setFeedback(""); setPendingQuestion(null);
    setFinished(false); setPoints(null); setLastGain(0); setLane(1); setEscaped(false); setStarted(true); setLoading(false);
  }, [grade, supabase]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowLeft", "a", "A"].includes(event.key)) { event.preventDefault(); setLane((value) => Math.max(0, value - 1)); }
      if (["ArrowRight", "d", "D"].includes(event.key)) { event.preventDefault(); setLane((value) => Math.min(2, value + 1)); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function answer(value: number) {
    if (!question || answered !== null || busy || finished) return;
    setBusy(true); setError("");
    const { data, error: invokeError } = await supabase.functions.invoke("racing-game", {
      body: { action: "answer", attemptId, choice: value, round: question.round },
    });
    if (invokeError || !data) { setError(data?.error || invokeError?.message || "Jawaban belum berhasil dikirim. Coba lagi."); setBusy(false); return; }
    if (data.error) { setError(data.error); setBusy(false); return; }
    const result = data as AnswerResult;
    setAnswered(value); setCorrect(result.correctCount); setBoost(result.boost); setLastGain(result.gain);
    setPendingQuestion(result.nextQuestion); setFinished(result.finished); setPoints(result.points);
    setFeedback(result.correct ? `Benar! +${result.gain} BOOST. ${result.hint}` : `Belum tepat. ${result.hint}`);
    setBusy(false);
  }

  function next() {
    if (!pendingQuestion) return;
    setQuestion(pendingQuestion); setPendingQuestion(null); setAnswered(null); setFeedback(""); setLastGain(0);
  }

  return (
    <main className="racing-page buto-page">
      <header className="racing-header">
        <Link className="brand" href="/lounge"><span className="brand-mark">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link>
        <Link className="racing-back" href="/lounge">← Kembali ke Lounge</Link>
      </header>
      <section className="racing-wrap buto-wrap">
        <div className="racing-title"><span className="eyebrow">👹 FOREST RUNNER · MATH QUEST</span><h1>DIKEJAR <span>BUTO IJO!</span></h1><p>Berlarilah melewati hutan, kumpulkan BOOST dari jawaban perkalian yang tepat, dan capai garis finish!</p></div>
        <ThreeRacingScene boost={boost} lane={lane} />
        <div className="race-hud">
          <div className="race-stat"><small>POS KUIS</small><strong>{question ? question.round : "0"}/5</strong></div>
          <div className="race-stat"><small>JAWABAN BENAR</small><strong>{correct}/5</strong></div>
          <div className="race-stat boost-stat"><small>HOVERBOARD BOOST</small><strong>{boost}%</strong><div className="boost-meter"><i style={{width:`${boost}%`}}/></div></div>
        </div>
        <section className="race-question-card buto-question-card">
          {loading ? <div className="race-finish-panel"><span className="finish-trophy">🌳</span><h2>Menyiapkan hutan…</h2><p>Menyiapkan petualangan dan soal perkalian.</p></div>
          : authRequired ? <div className="race-finish-panel"><span className="finish-trophy">🔐</span><h2>Masuk untuk bermain</h2><p>Hasil permainan akan disimpan pada akunmu.</p><Link className="race-primary" href="/login">Masuk ke akun pemain →</Link></div>
          : !started ? <div className="race-finish-panel buto-start-panel"><span className="finish-trophy">👹</span><h2>Siap dikejar Buto Ijo?</h2><p>Pilih kelas untuk menyesuaikan tingkat soal perkalianmu.</p><div className="grade-picker" role="group" aria-label="Pilih kelas">{[3,4,5,6].map((value)=><button key={value} className={grade===value?"selected":""} onClick={()=>setGrade(value)}>Kelas {value}</button>)}</div><div className="grade-hint">{grade===3?"Perkalian 1–5":grade===4?"Perkalian 1–10":grade===5?"Perkalian 1–12":"Perkalian 2–15"}</div><button className="race-primary" onClick={()=>void startRace()}>MULAI LARI! →</button>{error?<p className="race-instruction" role="alert">{error}</p>:null}</div>
          : error && !question ? <div className="race-finish-panel"><h2>Belum bisa memulai</h2><p>{error}</p><button className="race-primary" onClick={()=>void startRace()}>Coba lagi</button></div>
          : finished ? <div className="race-finish-panel"><span className="finish-trophy">🏆</span><h2>BERHASIL LOLOS DARI BUTO IJO!</h2><p className="race-final-score">{correct} dari 5 jawaban benar</p><p>Nilai kuis: <b>{correct*20}/100</b></p><p className="race-final-score">+{points??0} POIN</p><p>Poin sudah dicatat pada riwayat akunmu.</p><button className="race-primary" onClick={()=>{setStarted(false);setQuestion(null);setFeedback("");setError("");}}>Main lagi ↻</button></div>
          : question ? <>
            <div className="race-question-top"><span>⭐ POS KUIS {question.round} / 5</span><small>Perkalian · Kelas {grade}</small></div>
            <h2>{question.prompt}</h2>
            <p className="race-instruction">Pilih jawaban yang tepat untuk menjauhkan Buto Ijo dan mengisi BOOST!</p>
            <div className="race-choices">{question.choices.map((choice,index)=><button key={`${question.round}-${choice}`} aria-label={`Jawaban ${choice}`} onClick={()=>void answer(choice)} disabled={answered!==null||busy} className={answered!==null&&choice===answered?(feedback.startsWith("Benar")?"is-right":"is-wrong"):""}><span>{String.fromCharCode(65+index)}</span>{choice}{answered===choice?(feedback.startsWith("Benar")?" ✓":" ✕"):""}</button>)}</div>
            {busy?<p className="race-instruction">Memeriksa jawaban…</p>:null}
            {feedback?<div className={feedback.startsWith("Benar")?"race-feedback good":"race-feedback"} role="status">{feedback}{lastGain>0?<b> +{lastGain} BOOST</b>:null}{pendingQuestion?<button className="race-primary" onClick={next}>Lanjut berlari →</button>:finished?<p>Petualangan selesai! Hasilmu sudah tersimpan.</p>:null}</div>:null}
            {error?<p className="race-instruction" role="alert">{error}</p>:null}
            <div className="runner-controls"><span>GERAKKAN PETUALANG</span><button onClick={()=>setLane((value)=>Math.max(0,value-1))} aria-label="Pindah lajur kiri">←</button><button onClick={()=>setLane(1)} aria-label="Kembali ke lajur tengah">●</button><button onClick={()=>setLane((value)=>Math.min(2,value+1))} aria-label="Pindah lajur kanan">→</button></div>
          </>:null}
        </section>
        <p className="race-demo-note">Lima pos kuis · Soal perkalian disiapkan dan diperiksa server · Skor tercatat pada akun pemain.</p>
      </section>
    </main>
  );
}
