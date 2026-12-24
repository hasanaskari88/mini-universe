"use client";
import {useCallback,useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
type Room={id:string;room_code:string;host_player_id:string;host:string;grade:number;max_players:number;status:string;created_at:string;updated_at:string;expires_at:string;started_at:string|null;players:{id:string;name:string;username:string;ready:boolean}[];raceAttempts:number;activeAttempts:number};
type Payload={error?:string;rooms?:Room[];total?:number;page?:number;pageSize?:number;message?:string};
const statuses=[{value:"all",label:"Semua status"},{value:"waiting",label:"Menunggu"},{value:"starting",label:"Countdown"},{value:"racing",label:"Balapan"},{value:"finished",label:"Selesai"},{value:"cancelled",label:"Ditutup"}];
const statusLabel=(s:string)=>statuses.find(x=>x.value===s)?.label??s;
const dateLabel=(v:string)=>new Date(v).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"});
export default function AdminRoomDashboard(){
 const [rooms,setRooms]=useState<Room[]>([]),[status,setStatus]=useState("all"),[search,setSearch]=useState(""),[page,setPage]=useState(0),[total,setTotal]=useState(0),[loading,setLoading]=useState(true),[busy,setBusy]=useState(""),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const load=useCallback(async()=>{
  setLoading(true);setError("");
  const {data,error:invokeError}=await createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"room-list",status,page}});
  if(invokeError||data?.error){setError(data?.error??"Daftar room belum dapat dimuat.");setLoading(false);return}
  setRooms(data?.rooms??[]);setTotal(data?.total??0);setLoading(false);
 },[status,page]);
 useEffect(()=>{void load()},[load]);
 const shown=rooms.filter(room=>{const q=search.trim().toLowerCase();return !q||room.room_code.toLowerCase().includes(q)||room.host.toLowerCase().includes(q)||room.players.some(p=>p.name.toLowerCase().includes(q)||p.username.toLowerCase().includes(q))});
 async function forceClose(room:Room){
  if(["finished","cancelled"].includes(room.status))return;
  if(!window.confirm("Force close room "+room.room_code+"? Semua attempt yang masih aktif akan ditandai gagal. Riwayat dan poin yang sudah tercatat tidak dihapus."))return;
  const reason=window.prompt("Alasan penutupan (opsional, maksimal 300 karakter):","Gangguan room / pemulihan oleh pengelola");
  if(reason===null)return;
  setBusy(room.id);setError("");setNotice("");
  const {data,error:invokeError}=await createClient().functions.invoke<Payload>("admin-player-management",{body:{action:"room-force-close",roomId:room.id,reason}});
  setBusy("");
  if(invokeError||data?.error){setError(data?.error??"Room belum berhasil ditutup.");return}
  setNotice(data?.message??"Room berhasil diproses.");await load();
 }
 return <section className="admin-room-control">
  <div className="admin-room-toolbar"><span>{loading?"Memuat data room...":total+" room tercatat"}</span><button type="button" className="player-refresh" onClick={()=>void load()} disabled={loading}>↻ Segarkan</button></div>
  {error?<p className="auth-error" role="alert">{error}</p>:null}{notice?<p className="profile-success" role="status">{notice}</p>:null}
  <div className="admin-room-filters"><label>Status<select value={status} onChange={e=>{setPage(0);setStatus(e.target.value)}}>{statuses.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}</select></label><label>Cari room / host / pemain<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Kode room atau nama pemain"/></label></div>
  <div className="admin-room-list">
   {shown.map(room=><article className="admin-room-card" key={room.id}>
    <header><div><strong>ROOM {room.room_code}</strong><small>Kelas {room.grade} · Host: {room.host}</small></div><span className={"admin-room-status status-"+room.status}>{statusLabel(room.status)}</span></header>
    <div className="admin-room-meta"><span>{room.players.length}/{room.max_players} pemain</span><span>{room.raceAttempts} attempt balapan</span><span>{room.activeAttempts} aktif</span><span>Dibuat {dateLabel(room.created_at)}</span></div>
    <p>{room.players.length?room.players.map(p=>p.name+(p.ready?" ✓":"")).join(" · "):"Tidak ada anggota room aktif."}</p>
    {["waiting","starting","racing"].includes(room.status)?<button type="button" className="admin-room-close" disabled={busy===room.id} onClick={()=>void forceClose(room)}>{busy===room.id?"Memproses...":"Force close room"}</button>:null}
   </article>)}
   {!loading&&!shown.length?<p className="player-empty">{search?"Tidak ada room yang cocok pada halaman ini.":"Belum ada room pada filter ini."}</p>:null}
  </div>
  <footer className="admin-room-pagination"><button type="button" className="player-refresh" disabled={page===0||loading} onClick={()=>setPage(p=>Math.max(0,p-1))}>← Sebelumnya</button><span>Halaman {page+1} · {total} room</span><button type="button" className="player-refresh" disabled={loading||(page+1)*50>=total} onClick={()=>setPage(p=>p+1)}>Berikutnya →</button></footer>
  <p className="admin-activity-note">Force close hanya tersedia untuk room menunggu atau sedang berjalan. Attempt aktif ditutup sebagai gagal, room dipertahankan dengan status ditutup, dan riwayat maupun ledger poin tidak dihapus. Setiap penutupan dicatat bersama administrator dan alasan.</p>
 </section>
}
