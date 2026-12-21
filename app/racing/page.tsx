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
  const [grade,setGrade]=useState(3),[question,setQuestion]=useState<Question|null>(null),[attemptId,setAttemptId]=useState("");
  const [correct,setCorrect]=useState(0),[boost,setBoost]=useState(0),[answered,setAnswered]=useState<number|null>(null);
  const [feedback,setFeedback]=useState(""),[pendingQuestion,setPendingQuestion]=useState<Question|null>(null);
  const [finished,setFinished]=useState(false),[finishRun,setFinishRun]=useState(false),[escaped,setEscaped]=useState(false);
  const [points,setPoints]=useState<number|null>(null),[loading,setLoading]=useState(false),[busy,setBusy]=useState(false);
  const [authRequired,setAuthRequired]=useState(false),[error,setError]=useState(""),[lane,setLane]=useState(1);
  const [started,setStarted]=useState(false),[quizOpen,setQuizOpen]=useState(false),[jumping,setJumping]=useState(false),[sliding,setSliding]=useState(false);
  const [lives,setLives]=useState(3),[coins,setCoins]=useState(0),[distanceScore,setDistanceScore]=useState(0),[gameOver,setGameOver]=useState(false),[paused,setPaused]=useState(true);
  const touchStart=useRef<{x:number;y:number}|null>(null),failedRef=useRef(false);

  const startRace=useCallback(async()=>{
    setLoading(true);setError("");setAuthRequired(false);
    const {data:userData,error:userError}=await supabase.auth.getUser();
    if(userError||!userData.user){setAuthRequired(true);setLoading(false);return;}
    const {data,error:invokeError}=await supabase.functions.invoke("racing-game",{body:{action:"start",grade}});
    if(invokeError||!data?.attemptId||!data?.question){setError(data?.error||invokeError?.message||"Belum dapat memulai petualangan.");setLoading(false);return;}
    setAttemptId(data.attemptId);setQuestion(data.question as Question);setCorrect(0);setBoost(0);setAnswered(null);setFeedback("");setPendingQuestion(null);
    setFinished(false);setFinishRun(false);setEscaped(false);setPoints(null);setLane(1);setLives(3);setCoins(0);setDistanceScore(0);setGameOver(false);
    setQuizOpen(false);setFinishRun(false);setPaused(false);setStarted(true);failedRef.current=false;setLoading(false);
  },[grade,supabase]);

  useEffect(()=>{
    const down=(e:KeyboardEvent)=>{
      if(!started||gameOver)return;
      if(e.key==="Escape"||e.key==="p"||e.key==="P"){e.preventDefault();if(!quizOpen)setPaused(v=>!v);return;}
      if(paused)return;
      if(["ArrowLeft","a","A"].includes(e.key)){e.preventDefault();setLane(v=>Math.max(0,v-1));}
      if(["ArrowRight","d","D"].includes(e.key)){e.preventDefault();setLane(v=>Math.min(2,v+1));}
      if(["ArrowUp","w","W"," "].includes(e.key)){e.preventDefault();setJumping(true);}
      if(["ArrowDown","s","S"].includes(e.key)){e.preventDefault();setSliding(true);}
    };
    const up=(e:KeyboardEvent)=>{if(["ArrowUp","w","W"," "].includes(e.key))setJumping(false);if(["ArrowDown","s","S"].includes(e.key))setSliding(false);};
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);
    return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);};
  },[started,gameOver,paused]);
  useEffect(()=>{if(!started||paused||gameOver||escaped)return;const timer=window.setInterval(()=>setDistanceScore(v=>v+12),1000);return()=>window.clearInterval(timer);},[started,paused,gameOver,escaped]);
  useEffect(()=>{if(!jumping)return;const t=window.setTimeout(()=>setJumping(false),650);return()=>window.clearTimeout(t);},[jumping]);
  useEffect(()=>{if(!sliding)return;const t=window.setTimeout(()=>setSliding(false),650);return()=>window.clearTimeout(t);},[sliding]);

  async function answer(value:number){
    if(!question||!quizOpen||answered!==null||busy||finished||gameOver)return;
    setBusy(true);setError("");
    const {data,error:invokeError}=await supabase.functions.invoke("racing-game",{body:{action:"answer",attemptId,choice:value,round:question.round}});
    if(invokeError||!data||data.error){setError(data?.error||invokeError?.message||"Jawaban belum berhasil dikirim.");setBusy(false);return;}
    const result=data as AnswerResult;
    setAnswered(value);setCorrect(result.correctCount);setBoost(result.boost);setPendingQuestion(result.nextQuestion);
    setFinished(result.finished);setPoints(result.points);setFeedback((result.correct?"Benar! BOOST bertambah "+result.gain+"%. ":"Belum tepat. ")+result.hint);
    setPaused(true);setBusy(false);
  }

  const loseLife=useCallback(()=>{
    setLives(value=>{
      const next=Math.max(0,value-1);
      if(next===0&&!failedRef.current){
        failedRef.current=true;setGameOver(true);setPaused(true);setQuizOpen(false);
        void supabase.functions.invoke("racing-game",{body:{action:"fail",attemptId}});
      }
      return next;
    });
  },[attemptId,supabase]);

  const openQuizGate=useCallback(()=>{if(!finished&&!gameOver){setQuizOpen(true);setPaused(true);}},[finished,gameOver]);
  const finishRace=useCallback(()=>{setFinishRun(false);setEscaped(true);setPaused(true);},[]);
  function nextSegment(){
    if(gameOver)return;
    setQuizOpen(false);
    if(finished){setFinishRun(true);setPaused(false);return;}
    if(pendingQuestion){setQuestion(pendingQuestion);setPendingQuestion(null);setAnswered(null);setFeedback("");}
    setPaused(false);
  }
  function handleTouchEnd(event:TouchEvent<HTMLDivElement>){
    const start=touchStart.current;touchStart.current=null;if(!start||paused||gameOver)return;
    const touch=event.changedTouches[0],dx=touch.clientX-start.x,dy=touch.clientY-start.y;
    if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
    if(Math.abs(dx)>Math.abs(dy))setLane(v=>Math.max(0,Math.min(2,v+(dx>0?1:-1))));
    else if(dy<0)setJumping(true);else setSliding(true);
  }

  const panelVisible = !started || loading || authRequired || quizOpen || gameOver || escaped || (finished && !finishRun) || (paused && started);

  return <main className={`racing-page buto-page buto-playing ${started ? "buto-active" : "buto-idle"} ${panelVisible ? "buto-panel-visible" : ""} ${started && quizOpen && question && !gameOver && !escaped ? "buto-quiz-visible" : ""}`}>
    <Link className="buto-exit" href="/lounge" aria-label="Kembali ke Lounge">← Lounge</Link>
    <header className="racing-header"><Link className="brand" href="/lounge"><span className="brand-mark">✦</span><span>grisan universe<span className="brand-period">.</span></span></Link><Link className="racing-back" href="/lounge">← Kembali ke Lounge</Link></header>
    <section className="racing-wrap buto-wrap">
      <div className="racing-title"><span className="eyebrow">🏁 GRISAN CIRCUIT · MATH RACE</span><h1>GRISAN <span>CIRCUIT</span></h1><p>Kendarai gokart, salip rival, kumpulkan koin, dan jawab soal untuk mendapatkan BOOST!</p></div>
      <div className="buto-scene-touch" onTouchStart={e=>{const t=e.touches[0];touchStart.current={x:t.clientX,y:t.clientY};}} onTouchEnd={handleTouchEnd}>
        <ThreeRacingScene key={attemptId} boost={boost} lane={lane} jumping={jumping} sliding={sliding} paused={paused} stopped={gameOver||escaped} finishGate={finishRun} onHit={loseLife} onCoin={()=>setCoins(v=>v+1)} onQuizGate={openQuizGate} onFinish={finishRace}/>
      </div>
      {started&&!quizOpen&&!gameOver&&!escaped?<div className="runner-controls buto-controls"><button onClick={()=>setPaused(true)} aria-label="Jeda balapan">Ⅱ</button><button onClick={()=>setLane(v=>Math.max(0,v-1))} aria-label="Lajur kiri">←</button><button onClick={()=>setJumping(true)} aria-label="Melompat">⬆</button><button onClick={()=>setSliding(true)} aria-label="Merunduk">⬇</button><button onClick={()=>setLane(v=>Math.min(2,v+1))} aria-label="Lajur kanan">→</button></div>:null}
      <div className="race-hud buto-hud">
        <div className="race-stat"><small>POS KUIS</small><strong>{question?question.round:0}/5</strong></div>
        <div className="race-stat"><small>NYAWA</small><strong className="buto-hearts">{"❤️".repeat(lives)}{"🤍".repeat(3-lives)}</strong></div>
        <div className="race-stat"><small>KOIN</small><strong>🪙 {coins}</strong></div>
        <div className="race-stat"><small>SKOR LARI</small><strong>{distanceScore+coins*10+correct*200}</strong></div>
        <div className="race-stat boost-stat"><small>BOOST</small><strong>{boost}%</strong><div className="boost-meter"><i style={{width:boost+"%"}}/></div></div>
      </div>
      <section className="race-question-card buto-question-card">
        {loading?<div className="race-finish-panel"><span className="finish-trophy">🌳</span><h2>Menyiapkan hutan…</h2><p>Menyiapkan petualangan berhitung.</p></div>
        :authRequired?<div className="race-finish-panel"><span className="finish-trophy">🔐</span><h2>Masuk untuk bermain</h2><p>Hasil permainan akan disimpan pada akunmu.</p><Link className="race-primary" href="/login">Masuk ke akun pemain →</Link></div>
        :!started?<div className="race-finish-panel buto-start-panel"><span className="finish-trophy">🏎️</span><h2>Siap masuk lintasan?</h2><p>Pilih kelas untuk memulai petualangan berhitung.</p><div className="grade-picker" role="group" aria-label="Pilih kelas">{[3,4,5,6].map(value=><button key={value} className={grade===value?"selected":""} onClick={()=>setGrade(value)}>Kelas {value}</button>)}</div><div className="grade-hint">{grade===3?"Perkalian & pembagian dasar":grade===4?"Operasi bilangan 1–10":grade===5?"Operasi bilangan sampai 12":"Operasi bilangan sampai 15"}</div><button className="race-primary" onClick={()=>void startRace()}>MULAI BALAPAN →</button>{error?<p role="alert" className="race-instruction">{error}</p>:null}</div>
        :gameOver?<div className="race-finish-panel"><span className="finish-trophy">🌿</span><h2>WAKTU ISTIRAHAT!</h2><p>Balapan selesai lebih awal. Coba lagi dan atur strategi melewati rintangan.</p><p className="race-final-score">{correct}/5 benar · {coins} koin terkumpul</p><button className="race-primary" onClick={()=>{setStarted(false);setQuestion(null);setError("");}}>COBA LAGI ↻</button></div>
        :escaped?<div className="race-finish-panel"><span className="finish-trophy">🏆</span><h2>FINISH! KAMU MENYELESAIKAN BALAPAN!</h2><p className="race-final-score">{correct} dari 5 jawaban benar · Nilai {correct*20}/100</p><p className="race-final-score">+{points??0} POIN</p><p>{coins} koin terkumpul. Poin akun sudah dicatat.</p><button className="race-primary" onClick={()=>{setStarted(false);setQuestion(null);setError("");}}>Main lagi ↻</button></div>
        :finished&&!quizOpen&&!finishRun?<div className="race-finish-panel"><span className="finish-trophy">🏁</span><h2>GERBANG FINISH SUDAH DEKAT!</h2><p>{correct}/5 jawaban benar · Nilai {correct*20}/100</p><p>Hadapi lintasan terakhir untuk menyelesaikan petualangan.</p><button className="race-primary" onClick={nextSegment}>LANJUT KE GARIS FINISH →</button></div>
        :quizOpen&&question?<><div className="race-question-top"><span>⭐ POS KUIS {question.round}/5</span><small>Berhitung · Kelas {grade}</small></div><h2>{question.prompt}</h2><p className="race-instruction">Jawab tepat untuk menambah BOOST dan menyalip rival!</p>
          <div className="race-choices">{question.choices.map((choice,index)=><button key={question.round+"-"+choice} onClick={()=>void answer(choice)} disabled={answered!==null||busy} className={answered!==null&&choice===answered?(feedback.startsWith("Benar")?"is-right":"is-wrong"):""}><span>{String.fromCharCode(65+index)}</span>{choice}{answered===choice?(feedback.startsWith("Benar")?" ✓":" ✕"):""}</button>)}</div>
          {busy?<p className="race-instruction">Memeriksa jawaban…</p>:null}
          {feedback?<div className={feedback.startsWith("Benar")?"race-feedback good":"race-feedback"} role="status"><p>{feedback}</p>{pendingQuestion?<button className="race-primary" onClick={nextSegment}>Lanjut berlari →</button>:finished?<button className="race-primary" onClick={nextSegment}>Menuju garis finish →</button>:null}</div>:null}
          {error?<p className="race-instruction" role="alert">{error}</p>:null}
        </>:null}
      </section>
      {started&&paused&&!quizOpen&&!gameOver&&!escaped&&!finished?<section className="race-question-card buto-question-card race-pause-card"><div className="race-finish-panel"><span className="finish-trophy">⏸️</span><h2>Balapan dijeda</h2><p>Lintasan berhenti sementara. Lanjutkan saat siap.</p><button className="race-primary" onClick={()=>setPaused(false)}>LANJUTKAN BALAPAN ▶</button><button className="race-secondary" onClick={()=>{setStarted(false);setQuestion(null);setPaused(true);}}>KELUAR KE MENU</button></div></section>:null}
      <p className="race-demo-note">Kontrol: tombol panah / WASD, lompat, merunduk, atau swipe pada layar. Setiap sesi memiliki lima soal perkalian dan pembagian.</p>
    </section>
  </main>;
}
