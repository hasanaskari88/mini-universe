"use client";

import Link from "next/link";
import { useState } from "react";

type Question = { prompt: string; answer: number; choices: number[]; hint: string };

function makeQuestion(): Question {
  const a = 1 + Math.floor(Math.random() * 10);
  const b = 1 + Math.floor(Math.random() * 10);
  const divide = Math.random() > 0.5;
  const answer = divide ? a : a * b;
  const prompt = divide ? `${a * b} ÷ ${b} = ?` : `${a} × ${b} = ?`;
  const values = new Set<number>([answer]);
  while (values.size < 4) {
    const offset = Math.floor(Math.random() * 19) - 9;
    values.add(Math.max(1, Math.min(100, answer + (offset || 3))));
  }
  return { prompt, answer, choices: [...values].sort(() => Math.random() - 0.5), hint: divide ? `${a * b} dibagi ${b} sama dengan ${a}.` : `${a} dikali ${b} sama dengan ${answer}.` };
}

const TOTAL = 8;

export default function RacingPage() {
  const [question, setQuestion] = useState<Question>(() => makeQuestion());
  const [round, setRound] = useState(1);
  const [boost, setBoost] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const [finished, setFinished] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [lastGain, setLastGain] = useState(0);

  function answer(value: number) {
    if (answered !== null || finished) return;
    const elapsed = (Date.now() - startedAt) / 1000;
    const right = value === question.answer;
    const gain = right ? Math.max(8, Math.round(24 - Math.min(elapsed, 8) * 2)) : 0;
    setAnswered(value);
    setLastGain(gain);
    if (right) {
      setCorrect((v) => v + 1);
      setBoost((v) => Math.min(100, v + gain));
      setFeedback(`Mantap! +${gain} BOOST · ${question.hint}`);
    } else {
      setFeedback(`Belum tepat, belum ada boost. ${question.hint}`);
    }
  }

  function next() {
    if (round >= TOTAL) { setFinished(true); return; }
    setRound((v) => v + 1);
    setQuestion(makeQuestion());
    setAnswered(null);
    setFeedback("");
    setStartedAt(Date.now());
  }

  function restart() {
    setQuestion(makeQuestion()); setRound(1); setBoost(0); setCorrect(0);
    setAnswered(null); setFeedback(""); setFinished(false); setStartedAt(Date.now()); setLastGain(0);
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
          <div className="race-stat"><small>PUTARAN</small><strong>{round}/{TOTAL}</strong></div>
          <div className="race-stat"><small>JAWABAN BENAR</small><strong>{correct}</strong></div>
          <div className="race-stat boost-stat"><small>BOOST POWER</small><strong>{boost}%</strong><div className="boost-meter"><i style={{width: `${boost}%`}}/></div></div>
        </div>
        <section className="race-question-card">
          {finished ? <div className="race-finish-panel"><span className="finish-trophy">🏆</span><h2>Balapan selesai!</h2><p className="race-final-score">{correct} dari {TOTAL} jawaban benar</p><p>Boost terkumpul: <b>{boost}%</b>. Ketepatan dan kecepatanmu menentukan tenaga kendaraan.</p><button className="race-primary" onClick={restart}>Balapan lagi ↻</button></div> : <>
            <div className="race-question-top"><span>🧠 PIT STOP MATEMATIKA</span><small>Perkalian & Pembagian · 1–10</small></div>
            <h2>{question.prompt}</h2>
            <p className="race-instruction">Pilih jawaban yang paling tepat untuk mendapatkan boost.</p>
            <div className="race-choices">{question.choices.map((choice, index) => <button key={`${round}-${choice}`} onClick={() => answer(choice)} disabled={answered !== null} className={answered !== null && choice === question.answer ? "is-right" : answered === choice ? "is-wrong" : ""}><span>{String.fromCharCode(65 + index)}</span>{choice}{answered !== null && choice === question.answer ? " ✓" : answered === choice ? " ✕" : ""}</button>)}</div>
            {feedback ? <div className={answered === question.answer ? "race-feedback good" : "race-feedback"} role="status">{feedback}{lastGain > 0 ? <b> +{lastGain} BOOST</b> : null}<button className="race-primary" onClick={next}>{round === TOTAL ? "Lihat hasil balapan" : "Lanjut balapan →"}</button></div> : null}
          </>}
        </section>
        <p className="race-demo-note">Mode solo tahap awal · Skor ini masih demo lokal dan belum masuk ke peringkat atau riwayat akun.</p>
      </section>
    </main>
  );
}
