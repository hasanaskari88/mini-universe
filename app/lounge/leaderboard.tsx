"use client";
import {useCallback,useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
type Entry={rank:number;displayName:string;className:string;schoolName:string;points:number};
type Result={error?:string;scopeLabel?:string;entries?:Entry[];myRank:number|null;myPoints:number;totalPlayers:number;message?:string};
type Scope="global"|"school"|"class";
export default function LoungeLeaderboard(){
 const [scope,setScope]=useState<Scope>("global"),[result,setResult]=useState<Result|null>(null),[busy,setBusy]=useState(true),[error,setError]=useState("");
 const load=useCallback(async(nextScope:Scope)=>{setBusy(true);setError("");const {data,error:invokeError}=await createClient().functions.invoke<Result>("leaderboard",{body:{scope:nextScope,mode:"overall"}});if(invokeError||data?.error){setError(data?.error??"Klasemen belum dapat dimuat.");setBusy(false);return;}setResult(data);setBusy(false);},[]);
 useEffect(()=>{void load(scope);},[scope,load]);
 return <section className="lounge-leaderboard">
  <header><div><span>🏆 HALL OF FAME</span><h2>Klasemen Universe</h2><small>Akumulasi poin dari aktivitas yang tercatat.</small></div><button type="button" onClick={()=>void load(scope)} disabled={busy}>↻</button></header>
  <nav aria-label="Lingkup klasemen">{([{id:"global",label:"🌐 Universe"},{id:"school",label:"🏫 Sekolah"},{id:"class",label:"📚 Kelas"}] as const).map(item=><button key={item.id} type="button" className={scope===item.id?"active":""} onClick={()=>setScope(item.id)}>{item.label}</button>)}</nav>
  {result?.myRank?<div className="lounge-leaderboard-mine"><strong>Posisimu #{result.myRank}</strong><span>{result.myPoints.toLocaleString("id-ID")} poin · {result.totalPlayers} peserta</span></div>:null}
  {busy?<p className="lounge-leaderboard-empty">Memuat klasemen...</p>:error?<p className="lounge-leaderboard-empty">{error}</p>:result?.entries?.length?<ol>{result.entries.slice(0,7).map((entry,index)=><li key={entry.rank+"-"+entry.displayName}><b className={index<3?"top":""}>{index===0?"🥇":index===1?"🥈":index===2?"🥉":"#"+entry.rank}</b><span><strong>{entry.displayName}</strong><small>{entry.className} · {entry.schoolName}</small></span><em>{entry.points.toLocaleString("id-ID")} pts</em></li>)}</ol>:<p className="lounge-leaderboard-empty">{result?.message??"Belum ada data peringkat."}</p>}
  <small className="lounge-leaderboard-foot">{result?.scopeLabel?"Lingkup: "+result.scopeLabel:"Peringkat diperbarui dari server."} · Data poin akun</small>
 </section>
}
