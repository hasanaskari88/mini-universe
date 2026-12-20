"use client";

import Link from "next/link";
import { useState } from "react";

const questions = [
  { prompt: "Lambang negara Indonesia adalah ...", choices: ["Pohon beringin", "Garuda Pancasila", "Bendera merah putih", "Padi dan kapas"], answer: 1, explanation: "Garuda Pancasila adalah lambang negara Indonesia." },
  { prompt: "Hasil dari 24 × 3 adalah ...", choices: ["62", "68", "72", "82"], answer: 2, explanation: "24 × 3 = 72." },
  { prompt: "Bagian tumbuhan yang menyerap air dari tanah adalah ...", choices: ["Daun", "Bunga", "Batang", "Akar"], answer: 3, explanation: "Akar menyerap air dan mineral dari tanah." }
];

export default function GuestPlayPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const question = questions[current];

  function choose(index: number) {
    if (selected !== null) return;
    setSelected(index);
    if (index === question.answer) setScore((value) => value + 1);
  }

  function next() {
    if (current === questions.length - 1) setFinished(true);
    else { setCurrent((value) => value + 1); setSelected(null); }
  }

  function restart() {
    setCurrent(0); setSelected(null); setScore(0); setFinished(false);
  }

  return (
    <main className="auth-shell">
      <section className="auth-card" style={{ width: "min(100%, 650px)" }}>
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>grisan universe<span className="brand-period">.</span></span>
        </Link>
        <span className="eyebrow">🎮 MODE TAMU · TANPA LOGIN</span>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 2.8rem)" }}>Arena Tantangan Mini</h1>
        <p className="auth-description">Coba permainan singkat ini sekarang. Tidak perlu kode pemain atau password. Nilai hanya untuk percobaan dan belum disimpan.</p>

        {finished ? (
          <div className="admin-status" style={{ textAlign: "center", padding: 28 }}>
            <div style={{ fontSize: 48 }}>🏆</div>
            <h2 style={{ margin: "8px 0", color: "#34466c" }}>Tantangan selesai!</h2>
            <p style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Skor kamu: {score} / {questions.length}</p>
            <p>Terus berlatih dan kumpulkan pengalaman baru!</p>
            <button className="auth-submit" onClick={restart}>Main lagi ↻</button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, margin: "20px 0 12px", color: "#71809e", fontWeight: 800, fontSize: 14 }}>
              <span>TANTANGAN {current + 1} / {questions.length}</span>
              <span>⭐ Skor: {score}</span>
            </div>
            <div style={{ height: 9, borderRadius: 99, background: "#edf0fa", overflow: "hidden", marginBottom: 22 }}>
              <div style={{ height: "100%", width: `${((current + 1) / questions.length) * 100}%`, background: "linear-gradient(90deg,#ff8c83,#8c78ed)", transition: "width .2s" }} />
            </div>
            <h2 style={{ color: "#34466c", fontSize: 21, lineHeight: 1.5 }}>{question.prompt}</h2>
            <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
              {question.choices.map((choice, index) => {
                const isCorrect = selected !== null && index === question.answer;
                const isWrong = selected === index && index !== question.answer;
                return (
                  <button key={choice} type="button" onClick={() => choose(index)} disabled={selected !== null}
                    style={{ width: "100%", padding: "14px 16px", textAlign: "left", borderRadius: 14, border: isCorrect ? "2px solid #69b98a" : isWrong ? "2px solid #ee8793" : "1.5px solid #e3e9f5", background: isCorrect ? "#eaf8ef" : isWrong ? "#fff0f0" : "#fbfcff", color: "#34466c", font: "inherit", fontWeight: 800, cursor: selected === null ? "pointer" : "default" }}>
                    {String.fromCharCode(65 + index)}. {choice} {isCorrect ? "✓" : isWrong ? "✕" : ""}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className="admin-status" style={{ marginTop: 16 }}>
                <strong>{selected === question.answer ? "Hebat! Jawabanmu benar." : "Belum tepat, tetap semangat!"}</strong>
                <span>{question.explanation}</span>
                <button className="auth-submit" onClick={next}>{current === questions.length - 1 ? "Lihat hasil" : "Tantangan berikutnya →"}</button>
              </div>
            )}
          </>
        )}
        <Link className="auth-back" href="/lounge">← Kembali ke Universe Lounge</Link>
        <p className="auth-help">Mode tamu adalah demo awal. Akun pemain dan penyimpanan progres akan menyusul.</p>
      </section>
    </main>
  );
}
