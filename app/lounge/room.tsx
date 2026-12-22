"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import ThreeWorldScene from "../components/three-world-scene";

type RoomPlayer = { display_name: string; avatar_key: string };
type LobbyPlayer = { playerId: string; displayName: string; avatarKey: string; isReady: boolean; isHost: boolean };
type LobbyRoom = { id: string; roomCode: string; hostPlayerId: string; grade: number; maxPlayers: number; status: string; createdAt: string; expiresAt: string; players: LobbyPlayer[] };
type ChatMessage = { id: string; playerId: string; displayName: string; text: string; announcement: boolean };
const avatarStyles: Record<string, string> = { "explorer-01": "adventurer", "comet-02": "lorelei", "leaf-03": "bottts", "star-04": "pixel-art" };
function avatarUrl(key: string, seed: string) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619);
  return `https://api.dicebear.com/11.x/${avatarStyles[key] || "adventurer"}/svg?seed=${(hash >>> 0).toString(36)}&backgroundColor=b6e3f4`;
}
function messageId() { return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2); }

export default function LoungeRoom() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [player, setPlayer] = useState<RoomPlayer | null>(null);
  const [players, setPlayers] = useState<RoomPlayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);
  const [currentUserId, setCurrentUserId] = useState("");
  const [room, setRoom] = useState<LobbyRoom | null>(null);
  const [rooms, setRooms] = useState<LobbyRoom[]>([]);
  const [roomCode, setRoomCode] = useState("");
  const [roomBusy, setRoomBusy] = useState(false);
  const [roomError, setRoomError] = useState("");
  const [chatDraft, setChatDraft] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const [speakerMode, setSpeakerMode] = useState(false);
  const roomChannelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  const lobbyAction = useCallback(async (action: string, payload: Record<string, unknown> = {}) => {
    const { data, error } = await supabase.functions.invoke("racing-lobby", { body: { action, ...payload } });
    if (error || data?.error) throw new Error(data?.error || error?.message || "Koneksi lobby belum tersedia.");
    return data as { room?: LobbyRoom | null; rooms?: LobbyRoom[] };
  }, [supabase]);
  const refreshRoom = useCallback(async (roomId: string) => {
    try { const data = await lobbyAction("get", { roomId }); setRoom(data.room || null); }
    catch { setRoom(null); }
  }, [lobbyAction]);
  const refreshRooms = useCallback(async () => {
    try { const data = await lobbyAction("list"); setRooms(data.rooms || []); setRoomError(""); }
    catch (error) { setRoomError(error instanceof Error ? error.message : "Daftar room belum dapat dimuat."); }
  }, [lobbyAction]);

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let alive = true;
    const join = async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) { if (alive) { setSignedOut(true); setLoading(false); } return; }
      if (!alive) return;
      setCurrentUserId(auth.user.id);
      const { data: profile } = await supabase.from("game_profiles").select("display_name,avatar_key").eq("id", auth.user.id).maybeSingle();
      if (!alive) return;
      const current = { display_name: profile?.display_name || "Explorer", avatar_key: profile?.avatar_key || "explorer-01" };
      setPlayer(current);
      const presenceKey = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : auth.user.id;
      channel = supabase.channel("grisan-lounge-main", { config: { presence: { key: presenceKey } } });
      channel.on("presence", { event: "sync" }, () => {
        const state = channel?.presenceState<RoomPlayer>();
        if (alive) setPlayers(Object.values(state || {}).flat().filter(Boolean));
      });
      channel.subscribe(async (status) => {
        if (status === "SUBSCRIBED") { await channel?.track(current); if (alive) setLoading(false); }
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") if (alive) setLoading(false);
      });
      try {
        const data = await lobbyAction("current");
        if (alive && data.room) setRoom(data.room);
        if (alive && !data.room) await refreshRooms();
      } catch (error) { if (alive) setRoomError(error instanceof Error ? error.message : "Status room belum dapat dimuat."); }
    };
    void join();
    return () => { alive = false; if (channel) void supabase.removeChannel(channel); };
  }, [supabase, lobbyAction, refreshRooms]);

  useEffect(() => {
    if (!room?.id) { roomChannelRef.current = null; return; }
    let alive = true;
    const channel = supabase.channel("racing-room:" + room.id, { config: { private: true, broadcast: { self: false } } });
    roomChannelRef.current = channel;
    channel.on("broadcast", { event: "room_changed" }, () => { if (alive) void refreshRoom(room.id); });
    channel.on("broadcast", { event: "chat_message" }, ({ payload }) => {
      if (!alive || !payload || typeof payload.text !== "string" || typeof payload.playerId !== "string") return;
      const text = payload.text.trim().slice(0, 120);
      if (!text) return;
      const incoming: ChatMessage = {
        id: typeof payload.id === "string" ? payload.id : messageId(),
        playerId: payload.playerId,
        displayName: typeof payload.displayName === "string" ? payload.displayName.slice(0, 40) : "Pemain",
        text, announcement: payload.announcement === true,
      };
      setChatMessages((current) => [...current.slice(-23), incoming]);
      if (incoming.announcement) setAnnouncement(incoming.displayName + ": " + incoming.text);
    });
    channel.subscribe(async (status) => {
      if (status === "SUBSCRIBED") await channel.send({ type: "broadcast", event: "room_changed", payload: { refresh: true } });
      else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") if (alive) setRoomError("Koneksi room terputus. Coba muat ulang room.");
    });
    return () => { alive = false; if (roomChannelRef.current === channel) roomChannelRef.current = null; void supabase.removeChannel(channel); };
  }, [room?.id, supabase, refreshRoom]);

  async function createRoom() {
    setRoomBusy(true); setRoomError("");
    try { const data = await lobbyAction("create"); if (data.room) { setRoom(data.room); setRoomCode(""); setChatMessages([]); setAnnouncement(""); } }
    catch (error) { setRoomError(error instanceof Error ? error.message : "Room belum dapat dibuat."); }
    finally { setRoomBusy(false); }
  }
  async function joinRoom(code: string) {
    setRoomBusy(true); setRoomError("");
    try { const data = await lobbyAction("join", { roomCode: code }); if (data.room) { setRoom(data.room); setRoomCode(""); setChatMessages([]); setAnnouncement(""); } }
    catch (error) { setRoomError(error instanceof Error ? error.message : "Belum dapat bergabung."); }
    finally { setRoomBusy(false); }
  }
  async function toggleReady() {
    if (!room) return;
    const mine = room.players.find((member) => member.playerId === currentUserId);
    setRoomBusy(true); setRoomError("");
    try {
      const data = await lobbyAction("ready", { roomId: room.id, isReady: !mine?.isReady });
      if (data.room) setRoom(data.room);
      await roomChannelRef.current?.send({ type: "broadcast", event: "room_changed", payload: { refresh: true } });
    } catch (error) { setRoomError(error instanceof Error ? error.message : "Status siap belum tersimpan."); }
    finally { setRoomBusy(false); }
  }
  async function leaveRoom() {
    if (!room) return;
    setRoomBusy(true); setRoomError("");
    try {
      await lobbyAction("leave", { roomId: room.id });
      setRoom(null); setChatMessages([]); setAnnouncement("");
      await refreshRooms();
    } catch (error) { setRoomError(error instanceof Error ? error.message : "Belum dapat keluar dari room."); }
    finally { setRoomBusy(false); }
  }
  async function sendChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = chatDraft.trim();
    if (!text || !room || text.length > 120) return;
    if (/https?:\/\/|www\./i.test(text)) { setRoomError("Tautan tidak diperbolehkan di chat room."); return; }
    const mine = room.players.find((member) => member.playerId === currentUserId);
    const message: ChatMessage = {
      id: messageId(), playerId: currentUserId,
      displayName: mine?.displayName || player?.display_name || "Pemain",
      text, announcement: speakerMode,
    };
    const channel = roomChannelRef.current;
    if (!channel) { setRoomError("Chat sedang menghubungkan. Coba lagi sebentar."); return; }
    setChatMessages((current) => [...current.slice(-23), message]);
    if (message.announcement) setAnnouncement(message.displayName + ": " + message.text);
    setChatDraft(""); setSpeakerMode(false);
    const result = await channel.send({ type: "broadcast", event: "chat_message", payload: message });
    if (result !== "ok") setRoomError("Pesan belum terkirim. Coba lagi.");
  }
  function nudge(key: string) {
    window.dispatchEvent(new KeyboardEvent("keydown", { key }));
    window.setTimeout(() => window.dispatchEvent(new KeyboardEvent("keyup", { key })), 160);
  }

  if (signedOut) return <main className="lounge-gate"><div><h1>Masuk ke Grisan Universe</h1><p>Gunakan akun pemain untuk bergabung dengan teman-teman.</p><Link href="/login">Masuk</Link></div></main>;

  if (!room) return <main className="online-lounge room-browser">
    <header className="lounge-topbar">
      <Link href="/" className="lounge-brand">✦ GRISAN UNIVERSE</Link>
      <div className="lounge-online"><i/> {loading ? "MENGHUBUNGKAN" : players.length + " PEMAIN ONLINE"}</div>
      <Link className="lounge-profile" href="/profile" aria-label="Profil pemain">{player ? <img src={avatarUrl(player.avatar_key, currentUserId)} alt=""/> : "👤"}</Link>
    </header>
    <section className="room-browser-content">
      <div className="room-browser-heading"><span>ARENA BERMAIN</span><h1>Pilih Room Balapan</h1><p>Masuk ke room teman atau buat room baru untuk berkumpul.</p></div>
      <div className="room-browser-actions">
        <button className="room-create-button" disabled={roomBusy || loading} onClick={() => void createRoom()}>＋ BUAT ROOM</button>
        <button className="room-refresh-button" disabled={roomBusy} onClick={() => void refreshRooms()}>↻ SEGARKAN</button>
        <form className="room-code-form" onSubmit={(event) => { event.preventDefault(); void joinRoom(roomCode); }}>
          <input value={roomCode} onChange={(event) => setRoomCode(event.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g, "").slice(0, 6))} placeholder="KODE ROOM" aria-label="Kode room" maxLength={6}/>
          <button disabled={roomBusy || roomCode.length !== 6}>GABUNG</button>
        </form>
      </div>
      <div className="room-list-heading"><strong>ROOM TERSEDIA</strong><span>{rooms.length} ROOM</span></div>
      {loading ? <div className="room-empty-state">Menghubungkan ke Universe...</div> : rooms.length ? <div className="room-list-grid">
        {rooms.map((item) => <article className="room-list-card" key={item.id}>
          <div className="room-list-card-top"><span className="room-open-dot"/><small>MENUNGGU PEMAIN</small><b>{item.players.length}/{item.maxPlayers}</b></div>
          <h2>Room {item.roomCode}</h2>
          <div className="room-card-avatars">{item.players.slice(0, 5).map((member) => <img key={member.playerId} src={avatarUrl(member.avatarKey, member.playerId)} alt="" title={member.displayName}/>)}{item.players.length > 5 ? <span>+{item.players.length - 5}</span> : null}</div>
          <div className="room-card-footer"><span>Host: {item.players.find((member) => member.isHost)?.displayName || "Pemain"}</span><button disabled={roomBusy || item.players.length >= item.maxPlayers} onClick={() => void joinRoom(item.roomCode)}>GABUNG →</button></div>
        </article>)}
      </div> : <div className="room-empty-state"><strong>Belum ada room terbuka.</strong><span>Buat room pertama dan undang teman menggunakan kode room.</span></div>}
      {roomError ? <p className="room-browser-error" role="alert">{roomError}</p> : null}
      <Link className="room-browser-profile-link" href="/profile">Atur avatar dan profil →</Link>
    </section>
  </main>;

  const myRoomPlayer = room.players.find((member) => member.playerId === currentUserId);
  return <main className="online-lounge">
    <header className="lounge-topbar">
      <Link href="/" className="lounge-brand">✦ GRISAN UNIVERSE</Link>
      <div className="lounge-online"><i/> {players.length} PEMAIN ONLINE</div>
      <div className="lounge-top-actions"><span className="lounge-room-toggle">ROOM {room.roomCode} · {room.players.length}/{room.maxPlayers}</span><Link className="lounge-profile" href="/profile" aria-label="Ubah avatar">{player ? <img src={avatarUrl(player.avatar_key, currentUserId)} alt=""/> : "👤"}</Link></div>
    </header>
    {announcement ? <div className="lounge-announcement" role="status"><span>📢</span><div><b>PENGUMUMAN ROOM</b><strong>{announcement}</strong></div></div> : null}
    <section className="lounge-room">
      <ThreeWorldScene players={players} onEnter={() => router.push("/racing")}/>
      <div className="lounge-room-title"><span>WAITING LOUNGE</span><strong>Tempat berkumpul sebelum balapan</strong></div>
      <aside className="lounge-room-sidebar">
        <div className="lounge-sidebar-heading"><strong>PEMAIN ROOM</strong><span>{room.players.length}/{room.maxPlayers}</span></div>
        <ul>{room.players.map((member) => <li key={member.playerId}><img src={avatarUrl(member.avatarKey, member.playerId)} alt=""/><span><b>{member.displayName}</b><small>{member.isHost ? "HOST" : member.isReady ? "SIAP" : "MENUNGGU"}</small></span>{member.isReady ? <i>✓</i> : null}</li>)}</ul>
        <div className="lounge-sidebar-code"><small>KODE ROOM</small><b>{room.roomCode}</b><button onClick={() => { void navigator.clipboard?.writeText(room.roomCode).then(() => setRoomError("Kode room berhasil disalin.")).catch(() => setRoomError("Tidak dapat menyalin otomatis.")); }}>SALIN</button></div>
        <Link href="/profile" className="lounge-edit-avatar">✦ UBAH AVATAR</Link>
      </aside>
      <section className="lounge-chat-panel" aria-label="Chat room">
        <div className="lounge-chat-heading"><strong>CHAT ROOM</strong><span>Hanya anggota room</span></div>
        <div className="lounge-chat-messages" aria-live="polite">
          {chatMessages.length ? chatMessages.slice(-8).map((message) => <div className={message.announcement ? "lounge-chat-message is-announcement" : "lounge-chat-message"} key={message.id}><b>{message.displayName}</b><span>{message.text}</span>{message.announcement ? <small>📢</small> : null}</div>) : <p>Belum ada pesan. Sapa teman-temanmu!</p>}
        </div>
        <form className="lounge-chat-form" onSubmit={(event) => void sendChat(event)}>
          <input value={chatDraft} onChange={(event) => setChatDraft(event.target.value.slice(0, 120))} maxLength={120} placeholder="Tulis pesan..." aria-label="Tulis pesan chat"/>
          <button type="button" className={speakerMode ? "is-on" : ""} aria-label="Jadikan pengumuman berjalan" title="Tampilkan sebagai pengumuman" onClick={() => setSpeakerMode((value) => !value)}>📢</button>
          <button type="submit" disabled={!chatDraft.trim()} aria-label="Kirim chat">➤</button>
        </form>
        <small className="lounge-chat-note">Pesan sementara · tanpa pesan pribadi atau tautan</small>
      </section>
      <div className="lounge-bottom lounge-game-controls">
        <div className="lounge-control-pad" aria-label="Kontrol gerak avatar"><button onClick={() => nudge("ArrowLeft")} aria-label="Bergerak kiri">←</button><button onClick={() => nudge("ArrowUp")} aria-label="Bergerak maju">↑</button><button onClick={() => nudge("ArrowDown")} aria-label="Bergerak mundur">↓</button><button onClick={() => nudge("ArrowRight")} aria-label="Bergerak kanan">→</button></div>
        <span className="lounge-hint">GERAKKAN AVATAR · DEKATI PORTAL BIRU · TEKAN E</span>
        <div className="lounge-room-bottom-actions">
          <button className="lounge-ready-button" disabled={roomBusy} onClick={() => void toggleReady()}>{myRoomPlayer?.isReady ? "BATAL SIAP" : "SAYA SIAP"}</button>
          <button className="lounge-enter" onClick={() => router.push("/racing")}>BALAPAN SOLO →</button>
          <button className="lounge-leave-button" disabled={roomBusy} onClick={() => void leaveRoom()}>KELUAR ROOM</button>
        </div>
      </div>
      {roomError ? <p className="lounge-room-feedback" role="status">{roomError}</p> : null}
    </section>
  </main>;
}
