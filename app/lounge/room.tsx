"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import ThreeWorldScene from "../components/three-world-scene";

type RoomPlayer = { display_name: string; avatar_key: string };
type LobbyPlayer = { playerId: string; displayName: string; avatarKey: string; isReady: boolean; isHost: boolean };
type LobbyRoom = {
  id: string; roomCode: string; hostPlayerId: string; grade: number; maxPlayers: number;
  status: string; createdAt: string; expiresAt: string; players: LobbyPlayer[];
};
const avatarIcon: Record<string, string> = { "explorer-01": "🧑‍🚀", "comet-02": "☄️", "leaf-03": "🌿", "star-04": "⭐" };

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
  const [roomPanelOpen, setRoomPanelOpen] = useState(false);
  const [roomCode, setRoomCode] = useState("");
  const [roomBusy, setRoomBusy] = useState(false);
  const [roomError, setRoomError] = useState("");
  const roomChannelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  const lobbyAction = useCallback(async (action: string, payload: Record<string, unknown> = {}) => {
    const { data, error } = await supabase.functions.invoke("racing-lobby", { body: { action, ...payload } });
    if (error || data?.error) throw new Error(data?.error || error?.message || "Koneksi lobby belum tersedia.");
    return data as { room?: LobbyRoom | null; rooms?: LobbyRoom[] };
  }, [supabase]);

  const refreshRoom = useCallback(async (roomId: string) => {
    try {
      const data = await lobbyAction("get", { roomId });
      if (data.room) setRoom(data.room);
      else setRoom(null);
    } catch {
      setRoom(null);
    }
  }, [lobbyAction]);

  const refreshRooms = useCallback(async () => {
    try {
      const data = await lobbyAction("list");
      setRooms(data.rooms || []);
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Daftar room belum dapat dimuat.");
    }
  }, [lobbyAction]);

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let alive = true;
    const join = async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        if (alive) { setSignedOut(true); setLoading(false); }
        return;
      }
      if (!alive) return;
      setCurrentUserId(auth.user.id);
      const { data: profile } = await supabase.from("game_profiles")
        .select("display_name,avatar_key").eq("id", auth.user.id).maybeSingle();
      if (!alive) return;
      const current = {
        display_name: profile?.display_name || "Explorer",
        avatar_key: profile?.avatar_key || "explorer-01",
      };
      setPlayer(current);
      const presenceKey = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : auth.user.id;
      channel = supabase.channel("grisan-lounge-main", { config: { presence: { key: presenceKey } } });
      channel.on("presence", { event: "sync" }, () => {
        const state = channel?.presenceState<RoomPlayer>();
        const online = Object.values(state || {}).flat().filter(Boolean);
        if (alive) setPlayers(online);
      });
      channel.subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel?.track(current);
          if (alive) setLoading(false);
        }
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          if (alive) setLoading(false);
        }
      });
      try {
        const data = await lobbyAction("current");
        if (alive && data.room) setRoom(data.room);
      } catch (error) {
        if (alive) setRoomError(error instanceof Error ? error.message : "Status room belum dapat dimuat.");
      }
    };
    void join();
    return () => { alive = false; if (channel) void supabase.removeChannel(channel); };
  }, [supabase, lobbyAction]);

  useEffect(() => {
    if (!room?.id) { roomChannelRef.current = null; return; }
    let alive = true;
    const channel = supabase.channel("racing-room:" + room.id, { config: { private: true } });
    roomChannelRef.current = channel;
    channel.on("broadcast", { event: "room_changed" }, () => {
      if (alive) void refreshRoom(room.id);
    });
    channel.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await channel.send({ type: "broadcast", event: "room_changed", payload: { refresh: true } });
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        if (alive) setRoomError("Koneksi room terputus. Coba buka ulang panel room.");
      }
    });
    return () => {
      alive = false;
      if (roomChannelRef.current === channel) roomChannelRef.current = null;
      void supabase.removeChannel(channel);
    };
  }, [room?.id, supabase, refreshRoom]);

  useEffect(() => {
    if (roomPanelOpen && !room) void refreshRooms();
  }, [roomPanelOpen, room?.id, refreshRooms]);

  async function createRoom() {
    setRoomBusy(true); setRoomError("");
    try {
      const data = await lobbyAction("create");
      if (data.room) { setRoom(data.room); setRoomCode(""); }
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Room belum dapat dibuat.");
    } finally { setRoomBusy(false); }
  }

  async function joinRoom(code: string) {
    setRoomBusy(true); setRoomError("");
    try {
      const data = await lobbyAction("join", { roomCode: code });
      if (data.room) { setRoom(data.room); setRoomCode(""); }
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Belum dapat bergabung.");
    } finally { setRoomBusy(false); }
  }

  async function toggleReady() {
    if (!room) return;
    const mine = room.players.find((member) => member.playerId === currentUserId);
    setRoomBusy(true); setRoomError("");
    try {
      const data = await lobbyAction("ready", { roomId: room.id, isReady: !mine?.isReady });
      if (data.room) setRoom(data.room);
      await roomChannelRef.current?.send({ type: "broadcast", event: "room_changed", payload: { refresh: true } });
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Status siap belum tersimpan.");
    } finally { setRoomBusy(false); }
  }

  async function leaveRoom() {
    if (!room) return;
    setRoomBusy(true); setRoomError("");
    try {
      await roomChannelRef.current?.send({ type: "broadcast", event: "room_changed", payload: { refresh: true } });
      await lobbyAction("leave", { roomId: room.id });
      setRoom(null);
      await refreshRooms();
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Belum dapat keluar dari room.");
    } finally { setRoomBusy(false); }
  }

  function nudge(key: string) {
    window.dispatchEvent(new KeyboardEvent("keydown", { key }));
    window.setTimeout(() => window.dispatchEvent(new KeyboardEvent("keyup", { key })), 160);
  }

  if (signedOut) return <main className="lounge-gate"><div><h1>Masuk ke Lounge</h1><p>Gunakan akun pemain untuk bergabung dengan teman-teman.</p><Link href="/login">Masuk</Link></div></main>;

  const myRoomPlayer = room?.players.find((member) => member.playerId === currentUserId);

  return <main className="online-lounge">
    <header className="lounge-topbar">
      <Link href="/" className="lounge-brand">✦ GRISAN UNIVERSE</Link>
      <div className="lounge-online"><i/> {loading ? "MENGHUBUNGKAN" : players.length + " PEMAIN ONLINE"}</div>
      <div className="lounge-top-actions">
        <button className="lounge-room-toggle" onClick={() => setRoomPanelOpen((value) => !value)}>
          {room ? "ROOM " + room.players.length + "/" + room.maxPlayers : "ROOM BALAPAN"}
        </button>
        <Link className="lounge-profile" href="/profile">{player ? avatarIcon[player.avatar_key] || "🧑‍🚀" : "👤"}</Link>
      </div>
    </header>
    <section className="lounge-room">
      <ThreeWorldScene players={players} onEnter={() => router.push("/racing")} />
      {roomPanelOpen ? <aside className="lounge-party-panel">
        <div className="lounge-party-head">
          <strong>ROOM BALAPAN</strong>
          <button onClick={() => setRoomPanelOpen(false)} aria-label="Tutup panel room">×</button>
        </div>
        {room ? <>
          <div className="lounge-party-code">
            <span>KODE UNDANGAN</span><strong>{room.roomCode}</strong>
            <button onClick={() => { void navigator.clipboard?.writeText(room.roomCode).then(() => setRoomError("Kode room berhasil disalin.")).catch(() => setRoomError("Tidak dapat menyalin otomatis.")); }}>SALIN</button>
          </div>
          <div className="lounge-party-meta">{room.players.length} / {room.maxPlayers} PEMAIN · HOST: {room.players.find((member) => member.isHost)?.displayName || "Pemain"}</div>
          <ul className="lounge-party-list">
            {room.players.map((member) => <li key={member.playerId}>
              <span>{avatarIcon[member.avatarKey] || "🧑‍🚀"}</span><b>{member.displayName}</b>
              <small>{member.isHost ? "HOST" : member.isReady ? "SIAP" : "MENUNGGU"}</small>
            </li>)}
          </ul>
          <div className="lounge-party-actions">
            <button className="is-ready" disabled={roomBusy} onClick={() => void toggleReady()}>
              {myRoomPlayer?.isReady ? "BATAL SIAP" : "SAYA SIAP"}
            </button>
            <button className="is-leave" disabled={roomBusy} onClick={() => void leaveRoom()}>KELUAR</button>
          </div>
          <p className="lounge-party-note">Room dan status siap sudah aktif. Sinkronisasi balapan antarpemain menyusul; tombol Masuk Balapan tetap untuk mode solo.</p>
        </> : <>
          <button className="lounge-party-create" disabled={roomBusy} onClick={() => void createRoom()}>＋ BUAT ROOM</button>
          <form className="lounge-party-join" onSubmit={(event) => { event.preventDefault(); void joinRoom(roomCode); }}>
            <input value={roomCode} onChange={(event) => setRoomCode(event.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g, "").slice(0, 6))} placeholder="KODE ROOM" aria-label="Kode room" maxLength={6}/>
            <button disabled={roomBusy || roomCode.length !== 6}>GABUNG</button>
          </form>
          <div className="lounge-party-open">
            <div><strong>ROOM TERBUKA</strong><button onClick={() => void refreshRooms()}>SEGARKAN</button></div>
            {rooms.length ? rooms.map((item) => <div className="lounge-party-room" key={item.id}>
              <span><b>{item.roomCode}</b><small>{item.players.length}/{item.maxPlayers} pemain</small></span>
              <button disabled={roomBusy || item.players.length >= item.maxPlayers} onClick={() => void joinRoom(item.roomCode)}>GABUNG</button>
            </div>) : <p>Belum ada room terbuka.</p>}
          </div>
        </>}
        {roomError ? <p className="lounge-party-error" role="alert">{roomError}</p> : null}
      </aside> : null}
      <div className="lounge-bottom lounge-game-controls">
        <div className="lounge-control-pad" aria-label="Kontrol gerak avatar">
          <button onClick={() => nudge("ArrowLeft")} aria-label="Bergerak kiri">←</button>
          <button onClick={() => nudge("ArrowUp")} aria-label="Bergerak maju">↑</button>
          <button onClick={() => nudge("ArrowDown")} aria-label="Bergerak mundur">↓</button>
          <button onClick={() => nudge("ArrowRight")} aria-label="Bergerak kanan">→</button>
        </div>
        <span className="lounge-hint">GERAKKAN AVATAR · DEKATI PORTAL BIRU · TEKAN E</span>
        <button className="lounge-enter" onClick={() => router.push("/racing")}>MASUK BALAPAN →</button>
      </div>
    </section>
  </main>;
}
