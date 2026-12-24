"use client";
import {useCallback,useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";

type Entry={rank:number;displayName:string;className:string;schoolName:string;points:number;correctCount?:number;totalQuestions?:number;elapsedSeconds?:number};
type Result={error?:string;season?:{id:string;name:string;startsAt:string};scopeLabel?:string;entries?:Entry[];myRank:number|null;myPoints:number;myElapsedSeconds?:number|null;totalPlayers:number;message?:string};
type Scope="global"|"school"|"class";
type Mode="overall"|"racing"|"mission";

export default function LoungeLeaderboard(){
 const [scope,setScope]=useState<Scope>("global");
 const [mode,setMode]=useState<Mode>("overall");
 const [result,setResult]=useState<Result|null>(null);
 const [busy,setBusy]=useState(true);
 const [error,setError]=useState("");
 const load=useCallback(async(nextScope:Scope,nextMode:Mode)=>{
  setBusy(true);setError("");
  const {data,error:invokeError}=await createClient().functions.invoke<Result>("leaderboard",{body:{scope:nextScope,mode:nextMode}});
  if(invokeError||data?.error){setError(data?.error??"Klasemen belum dapat dimuat.");setBusy(false);return;}
  setResult(data);setBusy(false);
 },[]);
 useEffect(()=>{void load(scope,mode);},[scope,mode,load]);
 const entries=result?.entries??[];
 const noRecordedPoints=mode==="overall"&&entries.length>0&&entries.every(entry=>entry.points===0);
 return <section className="lounge-leaderboard">
  <header><div><span>🏆 HALL OF FAME</span><h2>Klasemen Universe</h2><small className="lounge-season-label">{result?.season?.name??"Season aktif"} · {mode==="overall"?"Total poin resmi dari riwayat aktivitas akun.":mode==="racing"?"Hasil terbaik dari attempt Grisan Circuit yang selesai.":"Waktu tercepat dari petualangan Misi Pulau yang selesai."}</small></div><button type="button" onClick={()=>void load(scope,mode)} disabled={busy} aria-label="Segarkan klasemen">↻</button></header>
  <nav className="lounge-leaderboard-modes" aria-label="Jenis klasemen">
   <button type="button" className={mode==="overall"?"active":""} onClick={()=>setMode("overall")}>⭐ POIN UNIVERSE</button>
   <button type="button" className={mode==="racing"?"active":""} onClick={()=>setMode("racing")}>🏁 HASIL BALAPAN</button>\n   <button type="button" className={mode==="mission"?"active":""} onClick={()=>setMode("mission")}>🏝️ MISI PULAU</button>
  </nav>
  <nav aria-label="Lingkup klasemen">{([{id:"global",label:"🌐 Universe"},{id:"school",label:"🏫 Sekolah"},{id:"class",label:"📚 Kelas"}] as const).map(item=><button key={item.id} type="button" className={scope===item.id?"active":""} onClick={()=>setScope(item.id)}>{item.label}</button>)}</nav>
  {result?.myRank?<div className="lounge-leaderboard-mine"><strong>Posisimu #{result.myRank}</strong><span>{mode==="mission"?(result.myElapsedSeconds!=null?Math.floor(result.myElapsedSeconds/60).toString().padStart(2,"0")+":"+Math.floor(result.myElapsedSeconds%60).toString().padStart(2,"0")+" · ":""):""}{result.myPoints.toLocaleString("id-ID")} {mode==="racing"?"poin balapan":"poin"} · {result.totalPlayers} peserta</span></div>:null}
  {busy?<p className="lounge-leaderboard-empty">Memuat klasemen...</p>:error?<p className="lounge-leaderboard-empty">{error}</p>:entries.length?<>
   {noRecordedPoints?<p className="lounge-leaderboard-explainer">Belum ada poin aktivitas yang tercatat. Klasemen ini membaca <b>riwayat poin resmi</b>; hasil balapan ada di tab <b>Hasil Balapan</b> dan rekor waktu Misi Pulau ada di tab <b>Misi Pulau</b>. Poin akan bertambah saat aktivitas menghasilkan reward.</p>:null}
   <ol>{entries.slice(0,7).map((entry,index)=><li key={entry.rank+"-"+entry.displayName}><b className={index<3?"top":""}>{index===0?"🥇":index===1?"🥈":index===2?"🥉":"#"+entry.rank}</b><span><strong>{entry.displayName}</strong><small>{entry.className} · {entry.schoolName}</small></span><em>{mode==="racing"?entry.correctCount+"/"+(entry.totalQuestions??5)+" benar · "+entry.points+" pts":mode==="mission"?(entry.elapsedSeconds!=null?Math.floor(entry.elapsedSeconds/60).toString().padStart(2,"0")+":"+Math.floor(entry.elapsedSeconds%60).toString().padStart(2,"0"):"—")+" · "+entry.points+" pts":entry.points.toLocaleString("id-ID")+" pts"}</em></li>)}</ol>
  </>:<p className="lounge-leaderboard-empty">{result?.message??"Belum ada data pada lingkup ini."}</p>}
  {mode==="mission"?<p className="lounge-leaderboard-explainer">Setiap penyelesaian Misi Pulau tersimpan. Daftar menampilkan waktu terbaik; posisi di luar 7 besar tetap punya rekor dan peringkat.</p>:null}
  <small className="lounge-leaderboard-foot">{result?.scopeLabel?"Lingkup: "+result.scopeLabel:"Peringkat diperbarui dari server."} · {mode==="overall"?"Sumber: player_point_events":mode==="racing"?"Sumber: racing_attempts selesai":"Sumber: misi_pulau_records"}</small>
 </section>
}
