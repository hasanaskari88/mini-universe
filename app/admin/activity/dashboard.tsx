"use client";
import {useCallback,useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
type Player={id:string;username:string;display_name:string;class_name:string;school_name:string;points_total:number;attempts_total:number;completed_total:number;last_active:string|null};
type Standing={class_name?:string;school_name:string;players:number;points:number};
type Attempt={id:string;username:string;display_name:string;class_name:string;attempt_type:string;status:string;correct_count:number;boost:number;points:number;game_title:string|null;created_at:string;completed_at:string|null};
type Season={id:string;name:string;status:"active"|"archived";starts_at:string;ends_at:string|null;points:number;pointEvents:number;players:number;games:number;completedGames:number};
type Payload={error?:string;stats?:{players:number;classes:number;attempts:number;completedAttempts:number;activePlayers7d:number};players?:Player[];classStandings?:Standing[];schoolStandings?:Standing[];recentAttempts?:Attempt[];historyAttempts?:Attempt[];historyTotal?:number;historyPage?:number;historyPageSize?:number};
const dateLabel=(v:string|null)=>v?new Date(v).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"}):"Belum ada";
export default function AdminActivityDashboard(){
 const [seasons,setSeasons]=useState<Season[]>([]),[seasonName,setSeasonName]=useState(""),[seasonBusy,setSeasonBusy]=useState(false),[seasonError,setSeasonError]=useState(""),[seasonMessage,setSeasonMessage]=useState(""),[seasonConfirm,setSeasonConfirm]=useState(false);
 const [data,setData]=useState<Payload|null>(null),[busy,setBusy]=useState(true),[error,setError]=useState(""),[tab,setTab]=useState("ringkasan"),[playerSummaryLoaded,setPlayerSummaryLoaded]=useState(false),[seasonLoaded,setSeasonLoaded]=useState(false);
 const [historySearch,setHistorySearch]=useState(""),[historyStatus,setHistoryStatus]=useState("all"),[historyType,setHistoryType]=useState("all"),[historySort,setHistorySort]=useState("newest"),[historyPage,setHistoryPage]=useState(0);
 const loadPlayerSummary=useCallback(async()=>{
  setBusy(true);setError("");
  const {data:result,error:invokeError}=await createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"activity-player-standings"}});
  if(invokeError||result?.error){setError(result?.error??"Rekap peserta dan klasemen belum dapat dimuat.");setBusy(false);return;}
  setData(current=>({...current,...result}));setPlayerSummaryLoaded(true);setBusy(false);
 },[]);
 const refreshAll=useCallback(async(page=historyPage)=>{
  setHistoryPage(page);setBusy(true);setError("");
  const loadStandings=["peserta","kelas","sekolah"].includes(tab);
  const [summary,history,standings]=await Promise.all([
   createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"activity-summary"}}),
   createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"activity-history",historyPage:page,historyStatus,historyType,historySort,historySearch:historySearch.trim()}}),
   loadStandings?createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"activity-player-standings"}}):Promise.resolve(null)
  ]);
  if(summary.error||summary.data?.error){setError(summary.data?.error??"Ringkasan belum dapat dimuat. Periksa koneksi dan sesi pengelola.");}
  if(history.error||history.data?.error){setError(history.data?.error??"Riwayat belum dapat dimuat. Periksa koneksi dan sesi pengelola.");}
  if(standings&&(standings.error||standings.data?.error)){setError(standings.data?.error??"Rekap peserta dan klasemen belum dapat dimuat.");}
  if(summary.data&&!summary.error&&!summary.data.error)setData(current=>({...current,...summary.data}));
  if(history.data&&!history.error&&!history.data.error)setData(current=>({...current,...history.data}));
  if(standings?.data&&!standings.error&&!standings.data.error){setData(current=>({...current,...standings.data}));setPlayerSummaryLoaded(true);}
  setBusy(false);
 },[historyPage,historyStatus,historyType,historySort,historySearch,tab]);
 const loadHistory=useCallback(async(page=historyPage)=>{
  setBusy(true);setError("");
  const {data:result,error:invokeError}=await createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"activity-history",historyPage:page,historyStatus,historyType,historySort,historySearch:historySearch.trim()}});
  if(invokeError||result?.error){setError(result?.error??"Riwayat belum dapat dimuat. Periksa koneksi dan sesi pengelola.");setBusy(false);return;}
  setData(current=>({...current,...result}));setBusy(false);
 },[historyPage,historyStatus,historyType,historySort,historySearch]);
 // eslint-disable-next-line react-hooks/exhaustive-deps
 useEffect(()=>{void refreshAll(0);},[]);
 useEffect(()=>{if(["peserta","kelas","sekolah"].includes(tab)&&!playerSummaryLoaded)void loadPlayerSummary();},[tab,playerSummaryLoaded,loadPlayerSummary]);
 const loadSeasons=useCallback(async()=>{
  setSeasonBusy(true);setSeasonError("");
  const {data:result,error:invokeError}=await createClient().functions.invoke<{error?:string;seasons?:Season[]}>("admin-player-management",{body:{action:"season-list"}});
  if(invokeError||result?.error){setSeasonError(result?.error??"Riwayat season belum dapat dimuat.");setSeasonBusy(false);return;}
  setSeasons(result?.seasons??[]);setSeasonLoaded(true);setSeasonBusy(false);
 },[]);
 useEffect(()=>{if(tab==="season"&&!seasonLoaded)void loadSeasons();},[tab,seasonLoaded,loadSeasons]);
 const startSeason=async()=>{
  if(!seasonConfirm){setSeasonConfirm(true);setSeasonMessage("Season aktif akan diarsipkan. Riwayatnya tetap aman; klasemen baru dimulai dari nol.");return;}
  setSeasonBusy(true);setSeasonError("");setSeasonMessage("");
  const {data:result,error:invokeError}=await createClient().functions.invoke<{error?:string;message?:string}>("admin-player-management",{body:{action:"season-create",name:seasonName.trim()}});
  if(invokeError||result?.error){setSeasonError(result?.error??"Season baru belum berhasil dibuat.");setSeasonBusy(false);setSeasonConfirm(false);return;}
  setSeasonMessage(result?.message??"Season baru berhasil dimulai.");setSeasonName("");setSeasonConfirm(false);await loadSeasons();setSeasonBusy(false);
 };
 const stats=data?.stats;
 return <section className="admin-activity">
  <div className="admin-activity-toolbar"><span>{busy?"Memuat data server...":"Data langsung dari database Grisan"}</span><button type="button" className="player-refresh" onClick={()=>void refreshAll()} disabled={busy}>{busy?"Memuat...":"↻ Segarkan"}</button></div>
  {error?<p className="auth-error" role="alert">{error}</p>:null}
  <nav className="admin-activity-tabs">{[{id:"ringkasan",label:"Ringkasan"},{id:"peserta",label:"Peserta"},{id:"kelas",label:"Klasemen kelas"},{id:"sekolah",label:"Klasemen sekolah"},{id:"riwayat",label:"Riwayat game"},{id:"season",label:"🏆 Season"}].map(x=><button type="button" key={x.id} className={tab===x.id?"active":""} onClick={()=>setTab(x.id)}>{x.label}</button>)}</nav>
  {busy&&!data?<p className="player-empty">Mengambil rekap dari database...</p>:null}
  {stats&&tab==="ringkasan"?<><div className="admin-activity-stats"><article><strong>{stats.players}</strong><span>Peserta terdaftar</span></article><article><strong>{stats.classes}</strong><span>Kelas terdaftar</span></article><article><strong>{stats.attempts}</strong><span>Total sesi permainan</span></article><article><strong>{stats.completedAttempts}</strong><span>Sesi selesai</span></article><article><strong>{stats.activePlayers7d}</strong><span>Aktif 7 hari terakhir</span></article></div><h2>Aktivitas terbaru</h2><div className="admin-activity-list">{(data?.recentAttempts??[]).slice(0,8).map(a=><article key={a.id}><div><strong>{a.display_name}</strong><span>{a.username} · {a.class_name} · {a.game_title??(a.attempt_type==="race"?"Balapan":a.attempt_type==="practice"?"Latihan":"Game Universe")}</span></div><b className={a.status==="completed"?"is-complete":"is-other"}>{a.status==="completed"?"Selesai":a.status==="failed"?"Belum selesai":a.status}</b><small>{dateLabel(a.completed_at??a.created_at)}</small></article>)}{!data?.recentAttempts?.length?<p className="player-empty">Belum ada aktivitas permainan.</p>:null}</div></>:null}
  {data&&tab==="peserta"?<><h2>Rekap per peserta</h2><div className="admin-activity-table-wrap"><table className="admin-activity-table"><thead><tr><th>Peserta</th><th>Kelas / Sekolah</th><th>Poin</th><th>Sesi</th><th>Selesai</th><th>Aktif terakhir</th></tr></thead><tbody>{(data.players??[]).map(p=><tr key={p.id}><td><strong>{p.display_name}</strong><small>{p.username}</small></td><td>{p.class_name}<small>{p.school_name}</small></td><td>{p.points_total}</td><td>{p.attempts_total}</td><td>{p.completed_total}</td><td>{dateLabel(p.last_active)}</td></tr>)}</tbody></table></div></>:null}
  {data&&tab==="kelas"?<><h2>Klasemen kelas</h2><div className="admin-activity-table-wrap"><table className="admin-activity-table"><thead><tr><th>Peringkat</th><th>Kelas</th><th>Sekolah</th><th>Peserta</th><th>Total poin</th></tr></thead><tbody>{(data.classStandings??[]).map((r,i)=><tr key={r.school_name+"-"+r.class_name}><td>#{i+1}</td><td><strong>{r.class_name}</strong></td><td>{r.school_name}</td><td>{r.players}</td><td>{r.points}</td></tr>)}</tbody></table></div>{!data.classStandings?.length?<p className="player-empty">Belum ada kelas dengan peserta terdaftar.</p>:null}</>:null}
  {data&&tab==="sekolah"?<><h2>Klasemen sekolah</h2><div className="admin-activity-table-wrap"><table className="admin-activity-table"><thead><tr><th>Peringkat</th><th>Sekolah</th><th>Peserta</th><th>Total poin</th></tr></thead><tbody>{(data.schoolStandings??[]).map((r,i)=><tr key={r.school_name}><td>#{i+1}</td><td><strong>{r.school_name}</strong></td><td>{r.players}</td><td>{r.points}</td></tr>)}</tbody></table></div>{!data.schoolStandings?.length?<p className="player-empty">Belum ada data sekolah.</p>:null}</>:null}
  {data&&tab==="riwayat"?<><h2>Riwayat permainan</h2><div className="admin-history-controls"><input aria-label="Cari peserta" placeholder="Cari nama atau kode peserta" value={historySearch} onChange={e=>setHistorySearch(e.target.value)} /><select aria-label="Filter status" value={historyStatus} onChange={e=>{setHistoryStatus(e.target.value);setHistoryPage(0);}}><option value="all">Semua status</option><option value="completed">Selesai</option><option value="failed">Belum selesai</option><option value="active">Aktif</option></select><select aria-label="Jenis permainan" value={historyType} onChange={e=>{setHistoryType(e.target.value);setHistoryPage(0);}}><option value="all">Semua jenis</option><option value="race">Balapan</option><option value="practice">Latihan</option><option value="game">Game Universe</option></select><select aria-label="Urutkan riwayat" value={historySort} onChange={e=>{setHistorySort(e.target.value);setHistoryPage(0);}}><option value="newest">Terbaru</option><option value="oldest">Terlama</option><option value="score">Benar terbanyak</option></select><button type="button" onClick={()=>{setHistoryPage(0);void loadHistory(0);}} disabled={busy}>Terapkan</button></div><p className="admin-history-count">{data.historyTotal??0} sesi · Halaman {(data.historyPage??0)+1}</p><div className="admin-activity-table-wrap"><table className="admin-activity-table"><thead><tr><th>Peserta</th><th>Permainan</th><th>Status</th><th>Benar</th><th>Poin</th><th>Waktu</th></tr></thead><tbody>{(data.historyAttempts??[]).map(a=><tr key={a.id}><td><strong>{a.display_name}</strong><small>{a.username} · {a.class_name}</small></td><td>{a.game_title??(a.attempt_type==="race"?"Balapan":a.attempt_type==="practice"?"Latihan":"Game Universe")}</td><td>{a.status==="completed"?"Selesai":a.status==="failed"?"Belum selesai":a.status}</td><td>{a.correct_count}{a.attempt_type==="game"?"":"/5"}</td><td>{a.points}</td><td>{dateLabel(a.completed_at??a.created_at)}</td></tr>)}</tbody></table></div><div className="admin-history-pagination"><button type="button" disabled={busy||historyPage<=0} onClick={()=>{const p=Math.max(0,historyPage-1);setHistoryPage(p);void loadHistory(p);}}>← Sebelumnya</button><span>Halaman {(data.historyPage??historyPage)+1} dari {Math.max(1,Math.ceil((data.historyTotal??0)/20))}</span><button type="button" disabled={busy||historyPage>=1000||(historyPage+1)*20>=(data.historyTotal??0)} onClick={()=>{const p=historyPage+1;setHistoryPage(p);void loadHistory(p);}}>Berikutnya →</button></div>{!(data.historyAttempts??[]).length?<p className="player-empty">Tidak ada riwayat yang cocok dengan filter.</p>:null}</>:null}
  {tab==="season"?<section className="admin-season-panel">
   <div className="admin-season-intro"><span>🏆 PENGELOLAAN KOMPETISI</span><h2>Season Hall of Fame</h2><p>Mulai season baru bersama-sama. Pencapaian season sebelumnya tetap tersimpan dan dapat dilihat kapan saja.</p></div>
   <div className="admin-season-create"><label htmlFor="universe-season-name">Nama season berikutnya</label><input id="universe-season-name" value={seasonName} maxLength={60} placeholder="Contoh: Season 2 · Semester Genap" onChange={e=>{setSeasonName(e.target.value);setSeasonConfirm(false);setSeasonMessage("");}}/><button type="button" disabled={seasonBusy||seasonName.trim().length<2} onClick={()=>void startSeason()}>{seasonBusy?"Memproses...":seasonConfirm?"Konfirmasi & mulai season":"Mulai season baru"}</button></div>
   {seasonMessage?<p className="admin-season-message" role="status">{seasonMessage}</p>:null}{seasonError?<p className="auth-error" role="alert">{seasonError}</p>:null}
   <div className="admin-season-history"><div><h3>Riwayat season</h3><button type="button" className="player-refresh" onClick={()=>void loadSeasons()} disabled={seasonBusy}>↻ Segarkan</button></div>
    {seasonBusy&&!seasons.length?<p className="player-empty">Memuat riwayat season...</p>:seasons.map(season=><article key={season.id} className={season.status==="active"?"is-active":""}><div className="admin-season-title"><strong>{season.name}</strong><span>{season.status==="active"?"SEASON AKTIF":"ARSIP"}</span></div><small>{dateLabel(season.starts_at)}{season.ends_at?" — "+dateLabel(season.ends_at):" — Berlangsung"}</small><div className="admin-season-stats"><span><b>{season.players}</b> pemain</span><span><b>{season.points}</b> poin</span><span><b>{season.completedGames}</b> game selesai</span></div></article>)}
    {!seasonBusy&&!seasons.length&&!seasonError?<p className="player-empty">Belum ada season.</p>:null}
   </div>
   <p className="admin-activity-note">Memulai season baru tidak menghapus akun, attempt, atau ledger lama. Klasemen Hall of Fame hanya menghitung aktivitas pada season aktif. Riwayat season lama tetap dapat dibuka dari daftar ini.</p>
  </section>:null}
  <p className="admin-activity-note">Rekap membaca riwayat Grisan Circuit dan ringkasan game Universe. Game santai mencatat satu hasil saat selesai; skor bersifat gamifikasi, bukan nilai ujian resmi.</p>
 </section>
}
