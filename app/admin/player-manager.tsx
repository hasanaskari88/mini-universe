"use client";
import {useCallback,useEffect,useMemo,useState} from "react";
import {createClient} from "@/lib/supabase/client";
type Room={id:string;school_name:string;name:string;created_at:string};
type Player={username:string;display_name:string;avatar_key:string;created_at:string;class_id:string|null;class:{name:string;school_name:string}|null;points_total:number};
type Credential={username:string;displayName:string;password:string;className:string};
type Failure={username:string;reason:string};
type Result={error?:string;message?:string;players?:Player[];classes?:Room[];class?:Room;credentials?:Credential[];failed?:Failure[]};
async function errorText(error:unknown,fallback:string){if(error&&typeof error==="object"&&"context"in error){const ctx=(error as {context?:unknown}).context;if(ctx instanceof Response){try{const b=await ctx.clone().json();if(typeof b?.error==="string")return b.error;if(typeof b?.message==="string")return b.message}catch{}return "Layanan menolak permintaan. Muat ulang dan masuk kembali jika sesi berakhir."}}return fallback}
export default function PlayerManager(){
 const [players,setPlayers]=useState<Player[]>([]),[classes,setClasses]=useState<Room[]>([]),[bulkText,setBulkText]=useState(""),[search,setSearch]=useState(""),[resetCode,setResetCode]=useState(""),[resetPin,setResetPin]=useState(""),[bulkPinText,setBulkPinText]=useState(""),[classId,setClassId]=useState(""),[schoolName,setSchoolName]=useState("Sekolah Utama"),[className,setClassName]=useState(""),[tab,setTab]=useState<"ringkasan"|"peserta"|"kelas"|"kartu">("ringkasan"),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[notice,setNotice]=useState(""),[error,setError]=useState(""),[failures,setFailures]=useState<Failure[]>([]),[credentials,setCredentials]=useState<Credential[]>([]);
 const loadPlayers=useCallback(async()=>{setLoading(true);const [p,c]=await Promise.all([createClient().functions.invoke<Result>("admin-player-management",{body:{action:"list"}}),createClient().functions.invoke<Result>("admin-player-management",{body:{action:"list-classes"}})]);if(p.error||p.data?.error){setError(p.data?.error??await errorText(p.error,"Daftar pemain belum dapat dimuat."));setLoading(false);return}if(c.error||c.data?.error){setError(c.data?.error??await errorText(c.error,"Daftar kelas belum dapat dimuat."));setLoading(false);return}const nextClasses=c.data?.classes??[];setPlayers(p.data?.players??[]);setClasses(nextClasses);setClassId(current=>current&&nextClasses.some(x=>x.id===current)?current:nextClasses[0]?.id??"");setError("");setLoading(false)},[]);
 useEffect(()=>{void loadPlayers()},[loadPlayers]);
 const rows=useMemo(()=>bulkText.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(line=>{const p=line.split("|");return{username:(p[0]??"").trim().toLowerCase(),displayName:(p[1]??"").trim(),pin:(p[2]??"").trim()}}),[bulkText]);
 const bulkPinRows=useMemo(()=>bulkPinText.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(line=>{const p=line.split("|");return{username:(p[0]??"").trim().toLowerCase(),pin:(p[1]??"").trim()}}),[bulkPinText]);
 const shown=useMemo(()=>{const q=search.trim().toLowerCase();return players.filter(p=>!q||p.username.includes(q)||p.display_name.toLowerCase().includes(q)||p.class?.name.toLowerCase().includes(q))},[players,search]);
 async function createClass(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");setNotice("");const {data,error:err}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"create-class",schoolName,className}});setBusy(false);if(err||data?.error||!data?.class){setError(data?.error??await errorText(err,"Kelas belum berhasil dibuat."));return}setClasses(current=>[...current,data.class!].sort((a,b)=>(a.school_name+a.name).localeCompare(b.school_name+b.name)));setClassId(data.class.id);setClassName("");setNotice("Kelas "+data.class.name+" berhasil ditambahkan.")}
 async function updatePlayerName(player:Player){
  const next=window.prompt("Ubah nama peserta:",player.display_name);
  if(next===null)return;
  const displayName=next.trim();
  if(!displayName||displayName.length>40){setError("Nama peserta harus 1–40 karakter.");return}
  setBusy(true);setError("");setNotice("");
  const {data,error:err}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"update-player-name",username:player.username,displayName}});
  setBusy(false);
  if(err||data?.error){setError(data?.error??await errorText(err,"Nama peserta belum berhasil diperbarui."));return}
  setNotice("Nama "+player.username+" berhasil diperbarui.");await loadPlayers();
 }
 async function assignClass(username:string,nextClassId:string){setBusy(true);setError("");const {data,error:err}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"assign-class",username,classId:nextClassId||null}});setBusy(false);if(err||data?.error){setError(data?.error??await errorText(err,"Kelas belum berhasil diperbarui."));return}setNotice("Kelas "+username+" berhasil diperbarui.");await loadPlayers()}
 async function createBulk(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(!rows.length){setError("Masukkan minimal satu baris pemain.");return}if(!classId){setError("Buat atau pilih kelas terlebih dahulu.");return}setBusy(true);setError("");setNotice("");setFailures([]);setCredentials([]);const {data,error:err}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"bulk-create",players:rows,classId}});setBusy(false);if(err||data?.error){setError(data?.error??await errorText(err,"Pembuatan akun belum berhasil."));return}setCredentials(data?.credentials??[]);setFailures(data?.failed??[]);setNotice(data?.message??"Proses selesai.");setBulkText("");await loadPlayers()}
 async function resetPlayer(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");setNotice("");setFailures([]);setCredentials([]);const {data,error:err}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"reset-password",username:resetCode,pin:resetPin}});setBusy(false);if(err||data?.error||!data?.credentials?.length){setError(data?.error??await errorText(err,"PIN belum berhasil diperbarui."));return}setCredentials(data?.credentials??[]);setNotice(data?.message??"PIN berhasil diperbarui.");setResetCode("");setResetPin("")}
 async function resetAllPlayers(){
   if(!players.length)return;
   if(!window.confirm("Reset PIN seluruh "+players.length+" peserta? Semua PIN lama langsung tidak berlaku."))return;
   setBusy(true);setError("");setNotice("");setFailures([]);setCredentials([]);
   const {data,error:err}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"reset-passwords"}});
   setBusy(false);
   if(err||data?.error){setError(data?.error??await errorText(err,"Reset PIN massal belum berhasil."));return}
   setCredentials(data?.credentials??[]);setFailures(data?.failed??[]);setNotice(data?.message??"Reset PIN massal selesai.");
  }
  async function resetCustomBatch(e:React.FormEvent<HTMLFormElement>){
   e.preventDefault();if(!bulkPinRows.length){setError("Masukkan minimal satu kode pemain.");return}
   setBusy(true);setError("");setNotice("");setFailures([]);setCredentials([]);
   const {data,error:err}=await createClient().functions.invoke<Result>("admin-player-management",{body:{action:"reset-passwords",players:bulkPinRows}});
   setBusy(false);
   if(err||data?.error){setError(data?.error??await errorText(err,"Reset PIN pilihan belum berhasil."));return}
   setCredentials(data?.credentials??[]);setFailures(data?.failed??[]);setNotice(data?.message??"Reset PIN selesai.");setBulkPinText("");
  }
  function copyAll(){void navigator.clipboard?.writeText(credentials.map(c=>"Nama: "+c.displayName+"\nKode pemain: "+c.username+"\nPIN: "+c.password+"\nKelas: "+c.className).join("\n\n"))}
 return <section className="player-manager">
  <div className="player-manager-heading"><div><span className="eyebrow">PUSAT PENGELOLAAN</span><h2>Pengelola Grisan</h2><p>Semua pengaturan pemain dalam menu yang lebih ringkas.</p></div><span className="player-count">{players.length} pemain</span></div>
  <nav className="admin-tabs" aria-label="Menu pengelola">{([{id:"ringkasan",label:"Ringkasan",icon:"🏠"},{id:"peserta",label:"Peserta",icon:"👥"},{id:"kelas",label:"Kelas",icon:"🏫"},{id:"kartu",label:"Kartu PIN",icon:"🪪"}] as const).map(x=><button type="button" key={x.id} className={tab===x.id?"admin-tab active":"admin-tab"} onClick={()=>setTab(x.id)}>{x.icon} {x.label}</button>)}</nav>
  {tab==="ringkasan"?<section className="admin-overview"><h3>Ringkasan pengelolaan</h3><div className="admin-overview-grid"><article><strong>{players.length}</strong><span>Total peserta</span></article><article><strong>{classes.length}</strong><span>Total kelas</span></article><article><strong>{players.filter(p=>!p.class_id).length}</strong><span>Belum masuk kelas</span></article></div><p>Gunakan menu Peserta untuk menambah dan mencari akun, Kelas untuk mengatur rombongan belajar, atau Kartu PIN untuk membantu pemain yang lupa login.</p><button type="button" className="auth-submit" onClick={()=>setTab("peserta")}>Kelola peserta →</button></section>:null}
  {notice?<p className="profile-success" role="status">{notice}</p>:null}{error?<p className="auth-error" role="alert">{error}</p>:null}{failures.length>0?<section className="player-failures"><h3>Baris yang belum berhasil</h3><ul>{failures.map((f,i)=><li key={f.username+i}><strong>{f.username}</strong><span>{f.reason}</span></li>)}</ul></section>:null}{credentials.length>0?<section className="credential-result" aria-live="polite"><div className="credential-result-heading"><h3>Kartu login siap dicetak</h3><p>{credentials.length} kartu dibuat. Cetak atau salin sekarang.</p></div>
   <div id="print-login-cards" className="credential-grid">{credentials.map(c=><article className="credential-card" key={c.username}><div className="credential-brand">✦ GRISAN UNIVERSE</div><h3>KARTU LOGIN PEMAIN</h3><p className="credential-name">{c.displayName}</p><dl><div><dt>Kode Pemain</dt><dd>{c.username}</dd></div><div><dt>PIN Login</dt><dd className="credential-password">{c.password}</dd></div><div><dt>Kelas</dt><dd>{c.className}</dd></div></dl><p className="credential-url">Masuk melalui halaman Login Grisan Universe</p><small>Gunakan akun sendiri agar poin dan riwayat tidak tercampur.</small></article>)}</div>
   <div className="credential-actions"><button type="button" className="auth-submit" onClick={()=>window.print()}>Cetak semua kartu</button><button type="button" className="player-refresh" onClick={copyAll}>Salin semua data login</button></div>
   <p className="credential-warning">PIN hanya tampil pada proses ini. Jika kartu hilang, pilih pemain lalu reset PIN untuk membuat kartu pengganti. Kartu lama tidak berlaku setelah reset.</p>
  </section>:null}
  {tab==="kelas"?<><form className="player-manager-form class-create-form" onSubmit={createClass}>
   <h3>1. Buat kelas</h3><label htmlFor="school-name">Nama sekolah</label><input id="school-name" value={schoolName} onChange={e=>setSchoolName(e.target.value)} maxLength={80} placeholder="Contoh: SD Negeri ..." required/>
   <label htmlFor="class-name">Nama kelas</label><div className="class-create-row"><input id="class-name" value={className} onChange={e=>setClassName(e.target.value)} maxLength={40} placeholder="Contoh: 6A" required/><button className="player-refresh" type="submit" disabled={busy||!className.trim()}>Tambah kelas</button></div>
   {classes.length>0?<small>Kelas tersedia: {classes.map(c=>c.name+" ("+c.school_name+")").join(" • ")}</small>:<small>Belum ada kelas. Buat kelas terlebih dahulu sebelum menambahkan pemain.</small>}
  </form>
  </>:null}
  {tab==="peserta"?<><form className="player-manager-form" onSubmit={createBulk}>
   <h3>2. Tambah pemain sekaligus</h3><p className="player-help">Satu baris: kode | nama | PIN pilihan (opsional). Kosongkan PIN agar dibuat otomatis.</p>
   <div className="player-example"><strong>Contoh:</strong><br/>andi01 | Andi Saputra | 123456<br/>budi02 | Budi Santoso<br/>citra03 | Citra Lestari</div>
   <label htmlFor="bulk-class">Masukkan ke kelas</label><select id="bulk-class" value={classId} onChange={e=>setClassId(e.target.value)} required disabled={classes.length===0}><option value="">Pilih kelas</option>{classes.map(c=><option key={c.id} value={c.id}>{c.name} — {c.school_name}</option>)}</select>
   <label htmlFor="bulk-players">Daftar pemain</label><textarea id="bulk-players" value={bulkText} onChange={e=>setBulkText(e.target.value)} rows={6} placeholder={"kode_pemain | Nama Lengkap | PIN opsional\ncontoh01 | Nama Siswa | 123456"} spellCheck={false}/>
   <small>{rows.length} baris terdeteksi. Maksimal 100 pemain sekali proses. PIN otomatis 8 angka; PIN pilihan 6–8 angka dan harus unik.</small>
   <button className="auth-submit" type="submit" disabled={busy||rows.length===0||!classId}>{busy?"Sedang membuat akun...":"Buat semua akun"}</button>
  </form>
  
  
  <div className="player-list-heading"><h3>Daftar peserta</h3><button type="button" className="player-refresh" onClick={()=>void loadPlayers()} disabled={loading}>{loading?"Memuat...":"Muat ulang"}</button></div>
  <input className="player-search" aria-label="Cari pemain" placeholder="Cari nama, kode, atau kelas..." value={search} onChange={e=>setSearch(e.target.value)}/>
  {loading?<p className="player-empty">Sedang memuat daftar pemain...</p>:shown.length===0?<p className="player-empty">{players.length===0?"Belum ada pemain. Tambahkan melalui formulir di atas.":"Pemain tidak ditemukan."}</p>:<ul className="player-list">{shown.map(p=><li key={p.username}><span className="player-list-avatar">{p.avatar_key==="comet-02"?"☄️":p.avatar_key==="leaf-03"?"🌿":p.avatar_key==="star-04"?"⭐":"🧑‍🚀"}</span><span className="player-list-name"><strong>{p.display_name}</strong><small>Kode: {p.username} · {p.class?.name??"Belum ada kelas"} · {p.points_total??0} poin</small></span><button type="button" className="player-refresh" onClick={()=>void updatePlayerName(p)} disabled={busy}>Edit nama</button><select aria-label={"Kelas "+p.display_name} value={p.class_id??""} onChange={e=>void assignClass(p.username,e.target.value)} disabled={busy}><option value="">Belum ada kelas</option>{classes.map(c=><option key={c.id} value={c.id}>{c.name} — {c.school_name}</option>)}</select><button type="button" className="player-refresh" onClick={()=>{setResetCode(p.username);setResetPin("");setTab("kartu")}}>Reset PIN</button></li>)}</ul>}
  </>:null}
  {tab==="kartu"?<>
   <form className="player-manager-form player-reset-form" onSubmit={resetPlayer}><h3>Reset PIN satu peserta</h3><label htmlFor="reset-code">Kode pemain</label><input id="reset-code" value={resetCode} onChange={e=>setResetCode(e.target.value.toLowerCase())} minLength={3} maxLength={20} pattern="[a-z0-9_]+" placeholder="Pilih dari daftar pemain" required/><label htmlFor="reset-pin">PIN baru (opsional)</label><input id="reset-pin" inputMode="numeric" pattern="[0-9]{6,8}" minLength={6} maxLength={8} value={resetPin} onChange={e=>setResetPin(e.target.value.replace(/\D/g,"").slice(0,8))} placeholder="Kosongkan untuk PIN otomatis"/><small>PIN khusus 6–8 angka. PIN otomatis dibuat jika kolom kosong.</small><button className="auth-submit" type="submit" disabled={busy||!resetCode.trim()}>{busy?"Memproses...":"Reset PIN + buat kartu"}</button></form>
   <section className="player-manager-form"><h3>Reset PIN seluruh peserta</h3><p>Setiap peserta mendapat PIN otomatis yang berbeda. Semua kartu baru akan muncul untuk dicetak sekaligus.</p><button className="auth-submit" type="button" disabled={busy||players.length===0} onClick={()=>void resetAllPlayers()}>{busy?"Memproses...":"Reset PIN semua ("+players.length+")"}</button></section>
   <form className="player-manager-form" onSubmit={resetCustomBatch}><h3>Reset dengan PIN pilihan</h3><p className="player-help">Satu baris per peserta: kode_pemain | PIN baru. PIN 6–8 angka dan harus berbeda antar peserta.</p><textarea value={bulkPinText} onChange={e=>setBulkPinText(e.target.value)} rows={5} placeholder={"andi01 | 123456\nbudi02 | 654321"} spellCheck={false}/><small>{bulkPinRows.length} peserta terdeteksi. Maksimal 100 peserta.</small><button className="auth-submit" type="submit" disabled={busy||bulkPinRows.length===0}>{busy?"Memproses...":"Reset PIN pilihan"}</button></form>
  </>:null}
 </section>
}