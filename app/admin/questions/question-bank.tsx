"use client";
import {useCallback,useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
type Package={id:string;source_package_id:string;title:string;subtest:string|null;activity_type:string|null;target_mode:string|null;show_results:boolean|null;question_count:number;is_active:boolean;synced_at:string;content_hash:string};
type Run={id:string;status:string;package_count:number;question_count:number;message:string|null;finished_at:string;content_hash:string|null};
type Payload={error?:string;packages?:Package[];runs?:Run[];configured?:boolean};
const dateLabel=(v:string|null|undefined)=>v?new Date(v).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"}):"Belum pernah";
export default function AdminQuestionBank(){
 const [data,setData]=useState<Payload|null>(null),[busy,setBusy]=useState(true),[syncing,setSyncing]=useState(false),[error,setError]=useState(""),[message,setMessage]=useState("");
 const load=useCallback(async()=>{setBusy(true);setError("");const {data:result,error:invokeError}=await createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"question-list"}});if(invokeError||result?.error){setError(result?.error??"Bank soal belum dapat dimuat.");setBusy(false);return;}setData(result);setBusy(false);},[]);
 useEffect(()=>{void load();},[load]);
 const sync=async()=>{setSyncing(true);setError("");setMessage("");const {data:result,error:invokeError}=await createClient().functions.invoke<{error?:string;message?:string;sync?:{package_count:number;question_count:number}}>("admin-player-management",{body:{action:"question-sync"}});if(invokeError||result?.error){setError(result?.error??"Sinkronisasi belum berhasil.");setSyncing(false);return;}setMessage(result?.message??"Sinkronisasi selesai.");await load();setSyncing(false);};
 const latest=data?.runs?.[0];
 return <section className="admin-question-bank">
  <div className="admin-question-toolbar"><span>{busy?"Memuat bank soal...":data?.configured?"Sumber rekanan terhubung":"Menunggu konfigurasi koneksi rekanan"}</span><button type="button" className="player-refresh" onClick={()=>void load()} disabled={busy||syncing}>↻ Segarkan</button></div>
  {error?<p className="auth-error" role="alert">{error}</p>:null}{message?<p className="profile-success" role="status">{message}</p>:null}
  <div className="admin-question-sync-card"><div><strong>📚 TKA Platform</strong><p>Sinkronisasi hanya membaca paket terbit. Kunci jawaban disimpan di server Grisan dan tidak dikirim ke browser.</p><small>Sinkron terakhir: {dateLabel(latest?.finished_at)}</small></div><button type="button" onClick={()=>void sync()} disabled={busy||syncing||!data?.configured}>{syncing?"MENYINKRONKAN...":"↻ SINKRONKAN SEKARANG"}</button></div>
  {!data?.configured&&!busy?<p className="admin-question-warning">Koneksi belum aktif. Endpoint read-only rekanan dan secret server harus dikonfigurasi terlebih dahulu. Tombol sinkronisasi akan aktif otomatis setelah konfigurasi tersedia.</p>:null}
  <div className="admin-question-stats"><article><strong>{data?.packages?.length??0}</strong><span>Paket tersimpan</span></article><article><strong>{data?.packages?.reduce((sum,p)=>sum+p.question_count,0)??0}</strong><span>Soal aktif di cache</span></article><article><strong>{latest?.question_count??0}</strong><span>Soal sinkron terakhir</span></article></div>
  <h2>Paket soal tersinkron</h2>
  {busy?<p className="player-empty">Mengambil daftar paket...</p>:data?.packages?.length?<div className="admin-question-list">{data.packages.map(p=><article key={p.id}><div><strong>{p.title}</strong><span>{p.subtest||"Tanpa submateri"} · {p.activity_type||"KUIS"} · {p.target_mode||"Semua mode"}</span></div><b>{p.question_count} soal</b><small>{p.is_active?"AKTIF":"ARSIP"} · {dateLabel(p.synced_at)}</small></article>)}</div>:<p className="player-empty">Belum ada paket. Jalankan sinkronisasi setelah koneksi dikonfigurasi.</p>}
  <h2>Riwayat sinkronisasi</h2>
  {data?.runs?.length?<div className="admin-question-runs">{data.runs.map(run=><article key={run.id}><b className={run.status==="success"?"is-complete":"is-other"}>{run.status==="success"?"BERHASIL":"GAGAL"}</b><span>{run.package_count} paket · {run.question_count} soal</span><small>{dateLabel(run.finished_at)}</small></article>)}</div>:<p className="player-empty">Belum ada catatan sinkronisasi.</p>}
  <p className="admin-question-warning">Bank ini masih berupa cache privat. Pemilihan paket aktif untuk tiap game dan pengiriman hasil permainan akan diaktifkan pada tahap berikutnya setelah format soal dan validator server diuji.</p>
 </section>
}
