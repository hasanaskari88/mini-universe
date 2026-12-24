"use client";
import {useCallback,useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
type Question={prompt:string;options:string[];answerIndex:number;explanation:string};
type Result={error?:string;questionPack?:Question[];questionCount?:number;message?:string};
const blank=():Question=>({prompt:"",options:["","","",""],answerIndex:0,explanation:""});
export default function RacingQuestionBank(){
 const [questions,setQuestions]=useState<Question[]>([]),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const load=useCallback(async()=>{setLoading(true);setError("");const {data,error:invokeError}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"racing-question-list"}});if(invokeError||!data||data.error){setError(data?.error??"Bank soal balapan belum dapat dimuat.");setLoading(false);return;}setQuestions(data.questionPack??[]);setLoading(false);},[]);
 useEffect(()=>{void load();},[load]);
 const update=(index:number,patch:Partial<Question>)=>setQuestions(current=>current.map((q,i)=>i===index?{...q,...patch}:q));
 const updateOption=(index:number,optionIndex:number,value:string)=>setQuestions(current=>current.map((q,i)=>i===index?{...q,options:q.options.map((v,j)=>j===optionIndex?value:v)}:q));
 const save=async()=>{setSaving(true);setError("");setNotice("");const {data,error:invokeError}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"racing-question-save",questionPack:questions}});if(invokeError||data?.error){setError(data?.error??"Bank soal belum berhasil disimpan.");setSaving(false);return;}setNotice(data?.message??"Bank soal berhasil disimpan.");await load();setSaving(false);};
 return <section className="racing-question-bank">
  <header className="racing-question-heading"><div><span>🏁 GRISAN CIRCUIT</span><h2>Bank Soal Balapan</h2><p>Lima soal diacak dari bank aktif setiap kali pemain memulai percobaan. Soal yang sudah keluar tidak diulang pada percobaan yang sama.</p></div><strong>{questions.length}/20</strong></header>
  <div className="racing-question-toolbar"><span>{loading?"Memuat bank soal...":questions.length+" soal tersimpan"}</span><button type="button" className="player-refresh" disabled={loading||saving} onClick={()=>void load()}>↻ Segarkan</button></div>
  {error?<p className="auth-error" role="alert">{error}</p>:null}{notice?<p className="profile-success" role="status">{notice}</p>:null}
  <div className="racing-question-list">
   {questions.map((q,index)=><details className="racing-question-item" key={index}>
    <summary><span>SOAL {index+1}</span><strong>{q.prompt||"Soal belum diberi pertanyaan"}</strong><b>⌄</b></summary>
    <div className="racing-question-fields">
     <label>Pertanyaan<input value={q.prompt} maxLength={180} onChange={e=>update(index,{prompt:e.target.value})} placeholder="Contoh: Berapakah hasil 7 × 8?"/></label>
     <div className="racing-question-options">{q.options.map((value,optionIndex)=><label key={optionIndex}>Pilihan {String.fromCharCode(65+optionIndex)}<input inputMode="numeric" value={value} maxLength={3} onChange={e=>updateOption(index,optionIndex,e.target.value.replace(/[^0-9]/g,""))}/></label>)}</div>
     <label>Jawaban benar<select value={q.answerIndex} onChange={e=>update(index,{answerIndex:Number(e.target.value)})}>{q.options.map((_,optionIndex)=><option key={optionIndex} value={optionIndex}>Pilihan {String.fromCharCode(65+optionIndex)}</option>)}</select></label>
     <label>Penjelasan singkat<input value={q.explanation} maxLength={300} onChange={e=>update(index,{explanation:e.target.value})} placeholder="Contoh: 7 × 8 = 56."/></label>
     <button type="button" className="racing-question-delete" onClick={()=>setQuestions(current=>current.filter((_,i)=>i!==index))}>Hapus soal ini</button>
    </div>
   </details>)}
   {!loading&&!questions.length?<p className="player-empty">Bank soal kosong. Tambahkan minimal lima soal.</p>:null}
  </div>
  <div className="racing-question-actions">
   <button type="button" className="racing-question-add" disabled={loading||saving||questions.length>=20} onClick={()=>setQuestions(current=>[...current,blank()])}>＋ Tambah soal</button>
   <button type="button" className="racing-question-save" disabled={loading||saving||questions.length<5} onClick={()=>void save()}>{saving?"MENYIMPAN...":"SIMPAN BANK SOAL"}</button>
  </div>
  <p className="racing-question-note">Aturan: 5–20 soal, empat pilihan angka untuk setiap soal, dan satu kunci jawaban. Perubahan berlaku untuk percobaan baru; balapan yang sedang berjalan tetap memakai snapshot soal saat dimulai.</p>
 </section>;
}
