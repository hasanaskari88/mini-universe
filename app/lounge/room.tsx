"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import ThreeWorldScene from "../components/three-world-scene";
import AvatarThumbnail from "../components/avatar-thumbnail";
import LoungeLeaderboard from "./leaderboard";
import { universeGames } from "../games/catalog";
import roomGameCatalog from "../../lib/games/room-catalog.json";

const loungeGames = universeGames.filter((game) => game.enabled);
type RoomGameOption = { slug: string; title: string; subtitle: string; emoji: string; enabled: boolean };
const ROOM_GAME_OPTIONS = roomGameCatalog as RoomGameOption[];
function getRoomGame(slug: string) { return ROOM_GAME_OPTIONS.find((game) => game.slug === slug) ?? null; }

type RoomPlayer = { username: string; display_name: string; avatar_key: string; role?: string; avatar_config?: import("../components/three-world-scene").AvatarConfig };
type LobbyPlayer = { playerId: string; displayName: string; avatarKey: string; avatarConfig?: import("../components/three-world-scene").AvatarConfig; isReady: boolean; isHost: boolean };
type RaceResult = { playerId: string; displayName: string; gridPosition: number | null; status: string; rank: number | null; correctCount: number; boost: number; elapsedMs: number | null };
type LobbyRoom = { id: string; roomCode: string; hostPlayerId: string; grade: number; gameSlug: string; activeMatchId: string | null; maxPlayers: number; status: string; startedAt: string | null; createdAt: string; expiresAt: string; players: LobbyPlayer[]; raceResults: RaceResult[] };
type ChatMessage = { id: string; playerId: string; displayName: string; text: string; announcement: boolean };

const matchIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function messageId() { return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2); }

// Release the UI wait without retrying: the server may still finish the original idempotent action.
function withRequestTimeout<T>(request: Promise<T>, message: string, timeoutMs = 12000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), timeoutMs);
    request.then(
      (value) => { clearTimeout(timer); resolve(value); },
      (error) => { clearTimeout(timer); reject(error); },
    );
  });
}

export default function LoungeRoom() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [player, setPlayer] = useState<RoomPlayer | null>(null);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);
  const [currentUserId, setCurrentUserId] = useState("");
  const [room, setRoom] = useState<LobbyRoom | null>(null);
  const [rooms, setRooms] = useState<LobbyRoom[]>([]);
  const [roomCode, setRoomCode] = useState("");
  const [selectedRoomGameSlug, setSelectedRoomGameSlug] = useState(() => ROOM_GAME_OPTIONS.find((game) => game.enabled)?.slug ?? "");
  const [roomBusy, setRoomBusy] = useState(false);
  const [roomError, setRoomError] = useState("");
  const [chatDraft, setChatDraft] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const [speakerMode, setSpeakerMode] = useState(false);
  const [roomChannelReady, setRoomChannelReady] = useState(false);
  const [onlinePlayerKeys, setOnlinePlayerKeys] = useState<string[]>([]);
  const [roomPresenceReady, setRoomPresenceReady] = useState(false);
  const [gamePage, setGamePage] = useState(0);
  const gamesPerPage = 4;
  const gamePageCount = Math.max(1, Math.ceil(loungeGames.length / gamesPerPage));
  const visibleGames = loungeGames.slice(gamePage * gamesPerPage, (gamePage + 1) * gamesPerPage);

  useEffect(() => {
    const requestedGame = searchParams.get("game");
    if (requestedGame && ROOM_GAME_OPTIONS.some((game) => game.slug === requestedGame && game.enabled)) {
      setSelectedRoomGameSlug(requestedGame);
    }
  }, [searchParams]);

  const lobbyAction = useCallback(async (action: string, payload: Record<string, unknown> = {}) => {
    const { data, error } = await withRequestTimeout(
      supabase.functions.invoke("racing-lobby", { body: { action, ...payload } }),
      "Layanan room belum merespons. Tombol dapat dicoba kembali tanpa memuat ulang halaman.",
    );
    if (error || data?.error) throw new Error(data?.error || error?.message || "Koneksi lobby belum tersedia.");
    return data as { room?: LobbyRoom | null; rooms?: LobbyRoom[]; message?: ChatMessage; matchId?: string; started?: boolean; finished?: boolean };
  }, [supabase]);
  const refreshRooms = useCallback(async () => {
    try { const data = await lobbyAction("list"); setRooms(data.rooms || []); setRoomError(""); }
    catch (error) { setRoomError(error instanceof Error ? error.message : "Daftar room belum dapat dimuat."); }
  }, [lobbyAction]);
  const roomRefreshRef = useRef<{
    inFlight: boolean;
    pending: boolean;
    timer: ReturnType<typeof setTimeout> | null;
  }>({ inFlight: false, pending: false, timer: null });
  const activeRoomIdRef = useRef<string | null>(null);

  const refreshRoom = useCallback((roomId: string) => {
    const state = roomRefreshRef.current;
    // Coalesce bursts of Realtime invalidations into one snapshot request.
    if (state.timer) clearTimeout(state.timer);
    state.timer = setTimeout(() => {
      state.timer = null;
      if (state.inFlight) {
        state.pending = true;
        return;
      }

      state.inFlight = true;
      state.pending = false;
      void (async () => {
        try {
          const data = await lobbyAction("get", { roomId });
          if (activeRoomIdRef.current === roomId) {
            setRoom(data.room || null);
            if (!data.room) void refreshRooms();
            setRoomError("");
          }
        } catch {
          // Ignore errors from a room that is no longer active.
          if (activeRoomIdRef.current === roomId) {
            // Keep the last confirmed room snapshot during transient network/function errors.
            setRoomError("Koneksi room sementara terganggu. Data terakhir tetap ditampilkan; coba segarkan kembali.");
          }
        } finally {
          state.inFlight = false;
          if (state.pending) {
            state.pending = false;
            // One trailing refresh covers changes received while the request was active.
            state.timer = setTimeout(() => {
              state.timer = null;
              void refreshRoom(roomId);
            }, 150);
          }
        }
      })();
    }, 120);
  }, [lobbyAction, refreshRooms]);

  useEffect(() => {
    let alive = true;
    const initialize = async () => {
      try {
        const { data: auth } = await supabase.auth.getUser();
        if (!auth.user) {
          if (alive) setSignedOut(true);
          return;
        }
        if (!alive) return;
        setCurrentUserId(auth.user.id);
        const { data: profile } = await supabase.from("game_profiles")
          .select("username,display_name,avatar_key,avatar_config,role").eq("id", auth.user.id).maybeSingle();
        if (!alive) return;
        setPlayer({
          username: profile?.username || "",
          display_name: profile?.display_name || "Explorer",
          avatar_key: profile?.avatar_key || "explorer-01",
          avatar_config: profile?.avatar_config as RoomPlayer["avatar_config"],
          role: profile?.role || "player",
        });
        const data = await lobbyAction("current");
        if (!alive) return;
        if (data.room) setRoom(data.room);
        else await refreshRooms();
      } catch (error) {
        if (alive) setRoomError(error instanceof Error ? error.message : "Status room belum dapat dimuat.");
      } finally {
        if (alive) setLoading(false);
      }
    };
    void initialize();
    return () => { alive = false; };
  }, [supabase, lobbyAction, refreshRooms]);

  useEffect(() => {
    activeRoomIdRef.current = room?.id ?? null;
    const state = roomRefreshRef.current;
    if (state.timer) clearTimeout(state.timer);
    state.timer = null;
    state.pending = false;
    return () => {
      const current = roomRefreshRef.current;
      if (current.timer) clearTimeout(current.timer);
      current.timer = null;
      current.pending = false;
    };
  }, [room?.id]);

  useEffect(() => {
    if (!room?.id || room.gameSlug !== "grisan-circuit" || (room.status !== "starting" && room.status !== "racing")) return;
    const ownAttempt = room.raceResults.find(result => result.playerId === currentUserId);
    const ownAttemptFinished = ownAttempt?.status === "completed" || ownAttempt?.status === "failed";
    if (!ownAttemptFinished) router.replace(`/racing?roomId=${room.id}&grade=${room.grade}&mode=race`);
  }, [room?.id, room?.grade, room?.status, room?.raceResults, currentUserId, router]);

  useEffect(() => {
    if (!room?.id || !currentUserId) {
      setRoomChannelReady(false);
      setOnlinePlayerKeys([]);
      setRoomPresenceReady(false);
      return;
    }
    let alive = true;
    let channel: ReturnType<typeof supabase.channel> | null = null;
    setRoomChannelReady(false);
    setOnlinePlayerKeys([]);
    setRoomPresenceReady(false);

    const connectRoomChannel = async () => {
      // Bootstrap Realtime with the signed-in player's JWT before subscribing.
      // Supabase JS continues syncing later TOKEN_REFRESHED/SIGNED_IN events itself.
      const { data: auth, error: authError } = await supabase.auth.getSession();
      if (!alive) return;
      if (authError || !auth.session?.access_token || (currentUserId && auth.session.user.id !== currentUserId)) {
        setRoomChannelReady(false);
        setRoomError("Sesi pemain belum siap untuk menyambungkan room. Muat ulang sesi login jika masalah berlanjut.");
        return;
      }
      await supabase.realtime.setAuth(auth.session.access_token);
      if (!alive) return;

      channel = supabase.channel("racing-room:" + room.id, {
        config: {
          private: true,
          broadcast: { self: false },
          presence: { key: currentUserId },
        },
      });
      channel.on("presence", { event: "sync" }, () => {
        if (alive && channel) {
          const keys = Object.keys(channel.presenceState());
          setOnlinePlayerKeys(keys);
          setRoomPresenceReady(keys.includes(currentUserId));
        }
      });
      channel.on("broadcast", { event: "room_changed" }, () => { if (alive) void refreshRoom(room.id); });
      channel.on("broadcast", { event: "game_start" }, ({ payload }) => {
        if (!alive || !payload || typeof payload !== "object") return;
        if (payload.type !== "game_start" || payload.roomId !== room.id
          || payload.hostPlayerId !== room.hostPlayerId
          || typeof payload.matchId !== "string" || !matchIdPattern.test(payload.matchId)) return;
        if (room.gameSlug === "misi-pulau") {
          router.push("/games/misi-pulau?roomId=" + room.id + "&matchId=" + payload.matchId);
        } else if (["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug)
          && payload.gameSlug === room.gameSlug) {
          router.push("/games/play/" + room.gameSlug + "?roomId=" + room.id + "&matchId=" + payload.matchId);
        }
      });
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
      channel.subscribe((status) => {
        if (!alive) return;
        if (status === "SUBSCRIBED") {
          setRoomChannelReady(true);
          setRoomError("");
          // Presence is used only for low-frequency online status, never movement.
          void channel?.track({ playerId: currentUserId }).then((result) => {
            if (!alive) return;
            if (result === "ok") setRoomPresenceReady(true);
            else setRoomError("Status online belum tersedia. Fitur room tetap dapat digunakan.");
          }).catch(() => {
            if (alive) setRoomError("Status online belum tersedia. Fitur room tetap dapat digunakan.");
          });
          // Realtime is an invalidation signal, not the source of truth.
          // Fetch one authoritative snapshot after every successful (re)join.
          void refreshRoom(room.id);
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          setRoomChannelReady(false);
          setOnlinePlayerKeys([]);
          setRoomPresenceReady(false);
          setRoomError("Koneksi pembaruan room terganggu. Sistem sedang menyambungkan kembali; tombol SIAP dan KELUAR tetap bisa digunakan.");
        } else if (status === "CLOSED") {
          setRoomChannelReady(false);
          setOnlinePlayerKeys([]);
          setRoomPresenceReady(false);
        }
      });
    };

    void connectRoomChannel().catch(() => {
      if (!alive) return;
      setRoomChannelReady(false);
      setOnlinePlayerKeys([]);
      setRoomPresenceReady(false);
      setRoomError("Sesi Realtime belum siap. Coba segarkan room.");
    });

    return () => {
      alive = false;
      setRoomChannelReady(false);
      setOnlinePlayerKeys([]);
      setRoomPresenceReady(false);
      if (channel) void supabase.removeChannel(channel);
    };
  }, [room?.id, room?.gameSlug, room?.hostPlayerId, supabase, refreshRoom, currentUserId, router]);

  async function createRoom() {
    setRoomBusy(true); setRoomError("");
    try { const data = await lobbyAction("create", { gameSlug: selectedRoomGameSlug }); if (data.room) { setRoom(data.room); setRoomCode(""); setChatMessages([]); setAnnouncement(""); } }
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
    } catch (error) { setRoomError(error instanceof Error ? error.message : "Status siap belum tersimpan."); }
    finally { setRoomBusy(false); }
  }
  async function startRoomRace() {
    if (!room || room.gameSlug !== "grisan-circuit" || !myRoomPlayer?.isHost) return;
    setRoomBusy(true); setRoomError("");
    try {
      const { data, error } = await withRequestTimeout(
        supabase.functions.invoke("racing-game", { body: { action: "start_room", roomId: room.id } }),
        "Permintaan mulai balapan belum mendapat jawaban. Segarkan room sebelum mencoba lagi.",
      );
      if (error || data?.error) throw new Error(data?.error || error?.message || "Balapan room belum dapat dimulai.");
      router.push(`/racing?roomId=${room.id}&grade=${room.grade}&mode=race`);
    } catch (error) { setRoomError(error instanceof Error ? error.message : "Balapan room belum dapat dimulai."); }
    finally { setRoomBusy(false); }
  }

  async function startMissionRoom() {
    if (!room || room.gameSlug !== "misi-pulau" || !myRoomPlayer?.isHost || room.status !== "waiting") return;
    setRoomBusy(true); setRoomError("");
    try {
      const data = await lobbyAction("start_misi_pulau", { roomId: room.id });
      if (typeof data.matchId !== "string" || !matchIdPattern.test(data.matchId)) {
        throw new Error("Identitas permainan belum diterima. Segarkan room.");
      }
      router.push("/games/misi-pulau?roomId=" + room.id + "&matchId=" + data.matchId);
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Misi Pulau belum dapat dimulai.");
    } finally {
      setRoomBusy(false);
    }
  }

  async function startHubGameRoom() {
    if (!room || !["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug)
      || !myRoomPlayer?.isHost || room.status !== "waiting") return;
    setRoomBusy(true); setRoomError("");
    try {
      const data = await lobbyAction("start_hub_game_room", { roomId: room.id });
      if (typeof data.matchId !== "string" || !matchIdPattern.test(data.matchId)) {
        throw new Error("Identitas permainan belum diterima. Segarkan room.");
      }
      router.push("/games/play/" + room.gameSlug + "?roomId=" + room.id + "&matchId=" + data.matchId);
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Game room belum dapat dimulai.");
    } finally {
      setRoomBusy(false);
    }
  }

  async function leaveRoom() {
    if (!room) return;
    if (room.gameSlug === "misi-pulau" && room.status === "starting") {
      setRoomError("Misi Pulau sedang berlangsung. Kembali ke permainan atau tunggu tim menyelesaikannya.");
      return;
    }
    setRoomBusy(true); setRoomError("");
    try {
      await lobbyAction("leave", { roomId: room.id });
      setRoom(null); setChatMessages([]); setAnnouncement("");
      await refreshRooms();
      setRoomError("Kamu sudah keluar dari room. Sekarang bisa bergabung ke room teman.");
    } catch (error) { setRoomError(error instanceof Error ? error.message : "Belum dapat keluar dari room."); }
    finally { setRoomBusy(false); }
  }

  async function switchAccount() {
    if (room?.gameSlug === "misi-pulau" && room.status === "starting") {
      setRoomError("Selesaikan Misi Pulau terlebih dahulu sebelum mengganti akun.");
      return;
    }
    setRoomBusy(true); setRoomError("");
    // Leaving is best-effort here: an unavailable lobby must not trap the player
    // in the current account. The server-side room expiry/admin recovery remains
    // responsible for any membership that could not be cleared during an outage.
    if (room) {
      try { await lobbyAction("leave", { roomId: room.id }); }
      catch { /* Continue to sign out so another account can be used. */ }
    }
    const { error } = await withRequestTimeout(
      supabase.auth.signOut(),
      "Permintaan keluar akun belum mendapat jawaban. Periksa koneksi lalu coba lagi.",
      10000,
    );
    if (error) {
      setRoomError("Belum dapat mengganti akun. Periksa koneksi lalu coba lagi.");
      setRoomBusy(false);
      return;
    }
    setSignedOut(true);
    router.replace("/login");
    router.refresh();
  }
  async function sendChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = chatDraft.trim();
    if (!text || !room || text.length > 120 || !roomChannelReady) return;
    setRoomError("");
    try {
      const result = await lobbyAction("chat", {
        roomId: room.id,
        text,
        announcement: speakerMode,
      });
      if (result.message) {
        setChatMessages((current) => [...current.slice(-23), result.message!]);
        if (result.message.announcement) {
          setAnnouncement(result.message.displayName + ": " + result.message.text);
        }
      }
      setChatDraft("");
      setSpeakerMode(false);
    } catch (error) {
      setRoomError(error instanceof Error ? error.message : "Pesan belum terkirim. Coba lagi.");
    }
  }
  function startMove(event: ReactPointerEvent<HTMLButtonElement>, key: string) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    window.dispatchEvent(new KeyboardEvent("keydown", { key }));
  }
  function stopMove(event: ReactPointerEvent<HTMLButtonElement>, key: string) {
    window.dispatchEvent(new KeyboardEvent("keyup", { key }));
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  if (signedOut) return <main className="lounge-gate"><div><h1>Masuk ke Grisan Universe</h1><p>Gunakan akun pemain untuk bergabung dengan teman-teman.</p><Link href="/login">Masuk</Link></div></main>;

  if (!room) return <main className="online-lounge room-browser">
    <header className="lounge-topbar">
      <Link href="/" className="lounge-brand">✦ GRISAN UNIVERSE</Link>
      <div className="lounge-browser-status">{loading ? "MENGHUBUNGKAN" : "PILIH ROOM"}</div>
      <div className="lounge-account-chip" title={player?.username ? `Kode pemain: ${player.username}` : "Akun pemain"}><strong>{player?.display_name || player?.username || (loading ? "Memuat…" : "Profil belum tersedia")}</strong></div>
      
      <button type="button" className="lounge-back-rooms" disabled={roomBusy} onClick={() => void switchAccount()}>GANTI AKUN</button>
      {player?.role === "admin" ? <Link className="lounge-admin-link" href="/admin">⚙ PENGELOLA</Link> : null}
      <Link className="lounge-profile" href="/profile" aria-label="Profil pemain">{player ? <AvatarThumbnail config={player.avatar_config} avatarKey={player.avatar_key} name={player.display_name}/> : "👤"}</Link>
    </header>
    <section className="room-browser-content">
      <div className="room-browser-main">
      <div className="room-browser-heading"><span>SELAMAT DATANG DI GRISAN UNIVERSE</span><h1>Temukan Ruang Bermain</h1><p>Berkumpul bersama teman, jelajahi portal game, dan kumpulkan pengalaman bermain.</p></div>
      <div className="room-browser-actions">
        <label className="room-game-picker">
          <span>GAME UNTUK ROOM</span>
          <select value={selectedRoomGameSlug} onChange={(event) => setSelectedRoomGameSlug(event.target.value)} disabled={roomBusy || loading}>
            {ROOM_GAME_OPTIONS.map((game) => <option key={game.slug} value={game.slug} disabled={!game.enabled}>{game.emoji} {game.title}{game.enabled ? "" : " · SEGERA HADIR"}</option>)}
          </select>
        </label>
        {getRoomGame("grisan-circuit")?.enabled ? <Link className="room-solo-button" href="/racing">🏎️ BALAPAN SOLO</Link> : <span className="room-solo-button" aria-disabled="true">🏎️ BALAPAN SOLO · SEGERA HADIR</span>}
        <button className="room-create-button" disabled={roomBusy || loading} onClick={() => void createRoom()}>＋ BUAT ROOM</button>
        <button className="room-refresh-button" disabled={roomBusy} onClick={() => void refreshRooms()}>↻ SEGARKAN</button>
        <form className="room-code-form" onSubmit={(event) => { event.preventDefault(); void joinRoom(roomCode); }}>
          <input value={roomCode} onChange={(event) => setRoomCode(event.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g, "").slice(0, 6))} placeholder="KODE ROOM" aria-label="Kode room" maxLength={6}/>
          <button disabled={roomBusy || roomCode.length !== 6}>GABUNG</button>
        </form>
      </div>
      <details className="lounge-world-dropdown">
        <summary className="lounge-world-summary">🪄 JELAJAHI UNIVERSE <span>{loungeGames.length} GAME</span><b>⌄</b></summary>
        <section className="lounge-world-portals" aria-label="Portal dunia game">
          <div className="lounge-world-grid">{visibleGames.map((game) => <article className={`lounge-world-card lounge-world-${game.theme}`} key={game.id}>
            <div className="lounge-world-art" aria-hidden="true"><span>{game.emoji}</span></div>
            <div className="lounge-world-copy"><small>{game.tag}</small><strong>{game.title}</strong><span>{game.subtitle}</span><Link href={game.href}>MAIN <b>→</b></Link></div>
          </article>)}</div>
          {gamePageCount > 1 ? <div className="lounge-game-pagination"><button type="button" disabled={gamePage===0} onClick={()=>setGamePage(page=>Math.max(0,page-1))}>←</button><span>{gamePage+1} / {gamePageCount}</span><button type="button" disabled={gamePage>=gamePageCount-1} onClick={()=>setGamePage(page=>Math.min(gamePageCount-1,page+1))}>→</button></div> : null}
          <p className="lounge-room-mode-note">Room bersama memakai game yang dipilih saat room dibuat. Game mandiri tetap bisa dibuka dari portal masing-masing.</p>
          <Link className="lounge-world-all-games" href="/games">BUKA KATALOG GAME LENGKAP →</Link>
        </section>
      </details>
      <div className="room-list-heading"><strong>ROOM TERSEDIA</strong><span>{rooms.length} ROOM</span></div>
      {loading ? <div className="room-empty-state">Menghubungkan ke Universe...</div> : rooms.length ? <div className="room-list-grid">
        {rooms.map((item) => <article className="room-list-card" key={item.id}>
          <div className="room-list-card-top"><span className="room-open-dot"/><small>MENUNGGU PEMAIN</small><b>{item.players.length}/{item.maxPlayers}</b></div>
          <h2>{getRoomGame(item.gameSlug)?.emoji || "🎮"} {getRoomGame(item.gameSlug)?.title || "Game Universe"}</h2><div className="room-card-code">KODE {item.roomCode}</div>
          <div className="room-card-avatars">{item.players.slice(0, 5).map((member) => <AvatarThumbnail key={member.playerId} config={member.avatarConfig} avatarKey={member.avatarKey} name={member.displayName}/>)}{item.players.length > 5 ? <span>+{item.players.length - 5}</span> : null}</div>
          <div className="room-card-footer"><span>Host: <b>{item.players.find((member) => member.isHost)?.displayName || "Pemain"}</b></span><button disabled={roomBusy || item.players.length >= item.maxPlayers} onClick={() => void joinRoom(item.roomCode)}>GABUNG →</button></div>
        </article>)}
      </div> : <div className="room-empty-state"><strong>Belum ada room terbuka.</strong><span>Buat room pertama dan undang teman menggunakan kode room.</span></div>}
      {roomError ? <p className="room-browser-error" role="alert">{roomError}</p> : null}
      <Link className="room-browser-profile-link" href="/profile">Atur avatar dan profil →</Link>
      </div>
      <aside className="room-browser-hall"><LoungeLeaderboard/></aside>
    </section>
  </main>;

  const myRoomPlayer = room.players.find((member) => member.playerId === currentUserId);
  const myRaceResult = room.raceResults.find((result) => result.playerId === currentUserId);
  const ownRaceFinished = myRaceResult?.status === "completed" || myRaceResult?.status === "failed";
  const readyCount = room.players.filter((member) => member.isReady).length;
  const onlineCount = room.players.filter((member) => onlinePlayerKeys.includes(member.playerId)).length;
  return <main className="online-lounge">
    <header className="lounge-topbar">
      <Link href="/" className="lounge-brand">✦ GRISAN UNIVERSE</Link>
      <div className="lounge-top-actions">
        <span className={roomChannelReady && roomPresenceReady ? "lounge-online is-connected" : "lounge-online is-connecting"} aria-live="polite"><i/> {roomChannelReady ? (roomPresenceReady ? onlineCount + " ONLINE" : "STATUS ONLINE TIDAK TERSEDIA") : "MENYAMBUNG"}</span>
        <span className="lounge-room-toggle">{getRoomGame(room.gameSlug)?.emoji || "🎮"} {getRoomGame(room.gameSlug)?.title || "Game Universe"} · ROOM {room.roomCode} · {room.players.length}/{room.maxPlayers}</span><div className="lounge-account-chip" title={player?.username ? `Kode pemain: ${player.username}` : "Akun pemain"}><strong>{player?.display_name || player?.username || (loading ? "Memuat…" : "Profil belum tersedia")}</strong></div><button type="button" className="lounge-back-rooms" disabled={roomBusy} onClick={() => void leaveRoom()}>← DAFTAR ROOM</button><button type="button" className="lounge-back-rooms" disabled={roomBusy} onClick={() => void switchAccount()}>GANTI AKUN</button>
      <Link className="lounge-profile" href="/profile" aria-label="Ubah avatar">{player ? <AvatarThumbnail config={player.avatar_config} avatarKey={player.avatar_key} name={player.display_name}/> : "👤"}</Link></div>
    </header>
    {announcement ? <div className="lounge-announcement" role="status"><span>📢</span><div><b>PENGUMUMAN ROOM</b><strong>{announcement}</strong></div></div> : null}
    <section className="lounge-room">
      <ThreeWorldScene players={room.players.filter((member) => member.playerId !== currentUserId).map((member) => ({ display_name: member.displayName, avatar_key: member.avatarKey, avatar_config: member.avatarConfig }))} localAvatarKey={player?.avatar_key || "explorer-01"} localAvatarConfig={player?.avatar_config} onEnter={() => { if (room.status !== "waiting") setRoomError(room.status === "finished" ? "Room sudah selesai." : "Game room sudah dimulai. Buka tombol MAIN SEKARANG."); else if (room.gameSlug === "misi-pulau") { if (myRoomPlayer?.isHost) void startMissionRoom(); else setRoomError("Tunggu host memulai Misi Pulau."); } else if (["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug)) { if (myRoomPlayer?.isHost) void startHubGameRoom(); else setRoomError("Tunggu host memulai game bersama."); } else if (room.gameSlug !== "grisan-circuit") setRoomError("Game room ini belum siap dimainkan."); else if (myRoomPlayer?.isHost) void startRoomRace(); else setRoomError("Tunggu host memulai balapan setelah semua pemain siap."); }}/>
      <div className="lounge-room-title"><span>{room.gameSlug === "misi-pulau" ? (room.status === "finished" ? "MISI SELESAI" : "MISI PULAU") : ["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug) ? (room.status === "finished" ? "GAME ROOM SELESAI" : room.status === "starting" ? "GAME BERSAMA DIMULAI" : "HUB GAME ROOM") : room.status === "finished" ? "RACE FINISHED" : room.status === "racing" ? (ownRaceFinished ? "YOUR RACE FINISHED" : "RACE IN PROGRESS") : room.status === "starting" ? "COUNTDOWN" : "WAITING LOUNGE"}</span><strong>{room.gameSlug === "misi-pulau" ? (room.status === "finished" ? "Pulau berhasil dijelajahi!" : "Jelajahi pulau bersama teman atau sendiri!") : ["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug) ? (room.status === "finished" ? "Ronde bersama sudah dimulai!" : room.status === "starting" ? "Ayo main bareng teman!" : "Kumpul dulu, lalu mulai game!") : room.status === "finished" ? "Balapan selesai!" : room.status === "racing" && ownRaceFinished ? "Kamu sudah finish!" : room.status === "racing" ? "Balapan sedang berlangsung" : room.status === "starting" ? "Balapan segera dimulai" : "Tempat berkumpul sebelum balapan"}</strong><small>{room.gameSlug === "misi-pulau" ? "Jelajahi pulau, pecahkan soal perkalian dan pembagian, lalu temukan jalan keluar." : ["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug) ? "Semua pemain memulai game yang sama. Mainkan ronde masing-masing, ulangi sesuka hati, dan poin otomatis masuk ke akun." : room.status === "finished" ? "Lihat hasil dan peringkat balapan room." : room.status === "racing" && ownRaceFinished ? "Menunggu pemain lain menyelesaikan balapan. Hasil room akan lengkap setelah semua attempt selesai." : room.status === "racing" ? "Selesaikan lima soal untuk mencapai finish." : room.status === "starting" ? "Countdown bersama sedang berjalan." : `${readyCount}/${room.players.length} pemain siap · Minimal 2 pemain. Host dapat mulai kapan saja; tombol SIAP hanya penanda. Posisi start diacak oleh server.`}</small></div>
      {room.gameSlug === "grisan-circuit" && (room.status === "finished" || ownRaceFinished) ? <section className="lounge-room-results" aria-label="Hasil balapan room">
        <header><strong>🏆 {room.status === "finished" ? "HASIL BALAPAN" : "HASIL SEMENTARA"}</strong><span>{room.raceResults.filter(result => result.status === "completed").length}/{room.raceResults.length} FINISH</span></header>
        <ol>{room.raceResults.map(result => <li key={result.playerId}>
          <b>{result.rank ? `#${result.rank}` : "—"} {result.displayName}</b>
          <span>{result.status === "completed" ? `${result.correctCount}/5 benar · ${result.elapsedMs != null ? (result.elapsedMs / 1000).toFixed(1) + " dtk" : "—"} · BOOST ${result.boost}%` : result.status === "failed" ? "Belum menyelesaikan balapan" : "Sedang balapan"}</span>
        </li>)}</ol>
      </section> : null}

      <div className="lounge-room-tools" aria-label="Panel room">
      <details className="lounge-room-dropdown">
        <summary className="lounge-dropdown-trigger" aria-label="Lihat pemain room">👥 {room.players.length}</summary>
        <aside className="lounge-room-sidebar">
        <div className="lounge-sidebar-heading"><strong>PEMAIN ROOM</strong><span>{room.players.length}/{room.maxPlayers}</span></div>
        <button className="room-refresh-button" disabled={roomBusy} onClick={() => void refreshRoom(room.id)}>↻ SEGARKAN ROOM</button>
        <small>POSISI START ACAK OTOMATIS</small>
        <ul>{room.players.map((member) => <li key={member.playerId}><AvatarThumbnail config={member.avatarConfig} avatarKey={member.avatarKey} name={member.displayName}/><span><b>{member.displayName}</b><small>{member.isHost ? "HOST · " : ""}{member.isReady ? "SIAP" : "MENUNGGU"}</small></span>{member.isReady ? <i>✓</i> : null}</li>)}</ul>
        <div className="lounge-sidebar-code"><small>KODE ROOM</small><b>{room.roomCode}</b><button onClick={() => { void navigator.clipboard?.writeText(room.roomCode).then(() => setRoomError("Kode room berhasil disalin.")).catch(() => setRoomError("Tidak dapat menyalin otomatis.")); }}>SALIN</button></div>
        <Link href="/profile" className="lounge-edit-avatar">✦ UBAH AVATAR</Link>
        </aside>
      </details>
      <details className="lounge-chat-dropdown">
        <summary className="lounge-dropdown-trigger" aria-label="Buka chat room">💬 {chatMessages.length}</summary>
      <section className="lounge-chat-panel" aria-label="Chat room">
        <div className="lounge-chat-heading"><strong>CHAT ROOM</strong><span>Hanya anggota room</span></div>
        <div className="lounge-chat-messages" aria-live="polite">
          {chatMessages.length ? chatMessages.slice(-8).map((message) => <div className={message.announcement ? "lounge-chat-message is-announcement" : "lounge-chat-message"} key={message.id}><b>{message.displayName}</b><span>{message.text}</span>{message.announcement ? <small>📢</small> : null}</div>) : <p>Belum ada pesan. Sapa teman-temanmu!</p>}
        </div>
        <form className="lounge-chat-form" onSubmit={(event) => void sendChat(event)}>
          <input value={chatDraft} onChange={(event) => setChatDraft(event.target.value.slice(0, 120))} maxLength={120} placeholder={roomChannelReady ? "Tulis pesan..." : "Menghubungkan..."} aria-label="Tulis pesan chat" disabled={!roomChannelReady}/>
          <button type="button" className={speakerMode ? "is-on" : ""} aria-label="Jadikan pengumuman berjalan" title="Tampilkan sebagai pengumuman" disabled={!roomChannelReady} onClick={() => setSpeakerMode((value) => !value)}>📢</button>
          <button type="submit" disabled={!chatDraft.trim() || !roomChannelReady} aria-label="Kirim chat">➤</button>
        </form>
        <small className="lounge-chat-note">{roomChannelReady ? "Pesan sementara · tanpa pesan pribadi atau tautan" : "Menghubungkan chat room..."}</small>
      </section>
      </details>
      <details className="lounge-leaderboard-dropdown"><summary className="lounge-dropdown-trigger" aria-label="Buka klasemen Universe">🏆 POIN</summary><LoungeLeaderboard/></details>
      </div>
      <div className="lounge-bottom lounge-game-controls">
        <div className="lounge-control-pad" aria-label="Kontrol gerak avatar"><button onPointerDown={(event) => startMove(event, "ArrowLeft")} onPointerUp={(event) => stopMove(event, "ArrowLeft")} onPointerCancel={(event) => stopMove(event, "ArrowLeft")} onLostPointerCapture={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowLeft" }))} aria-label="Bergerak kiri">←</button><button onPointerDown={(event) => startMove(event, "ArrowUp")} onPointerUp={(event) => stopMove(event, "ArrowUp")} onPointerCancel={(event) => stopMove(event, "ArrowUp")} onLostPointerCapture={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowUp" }))} aria-label="Bergerak maju">↑</button><button onPointerDown={(event) => startMove(event, "ArrowDown")} onPointerUp={(event) => stopMove(event, "ArrowDown")} onPointerCancel={(event) => stopMove(event, "ArrowDown")} onLostPointerCapture={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowDown" }))} aria-label="Bergerak mundur">↓</button><button onPointerDown={(event) => startMove(event, "ArrowRight")} onPointerUp={(event) => stopMove(event, "ArrowRight")} onPointerCancel={(event) => stopMove(event, "ArrowRight")} onLostPointerCapture={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight" }))} aria-label="Bergerak kanan">→</button></div>
        <span className="lounge-hint">GERAKKAN AVATAR · DEKATI PORTAL BIRU · TEKAN E</span>
        <div className="lounge-room-bottom-actions">
          {room.status === "waiting" ? <button className="lounge-ready-button" disabled={roomBusy} onClick={() => void toggleReady()}>{myRoomPlayer?.isReady ? "BATAL SIAP" : "SAYA SIAP"}</button> : null}
          {myRoomPlayer?.isHost && room.gameSlug === "grisan-circuit" && room.status === "waiting" ? <button className="lounge-enter" disabled={roomBusy || room.players.length < 2} onClick={() => void startRoomRace()}>MULAI BALAPAN BERSAMA →</button> : null}
          {myRoomPlayer?.isHost && room.gameSlug === "misi-pulau" && room.status === "waiting" ? <button className="lounge-enter" disabled={roomBusy || room.players.length < 1} onClick={() => void startMissionRoom()}>MULAI MISI (1–15 PEMAIN) →</button> : null}
          {myRoomPlayer?.isHost && ["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug) && room.status === "waiting" ? <button className="lounge-enter" disabled={roomBusy || room.players.length < 2} onClick={() => void startHubGameRoom()}>MULAI GAME BERSAMA (2–15 PEMAIN) →</button> : null}
          {["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug) && room.activeMatchId && (room.status === "starting" || room.status === "finished") ? <button className="lounge-enter" onClick={() => router.push("/games/play/" + room.gameSlug + "?roomId=" + room.id + "&matchId=" + room.activeMatchId)}>MAIN SEKARANG →</button> : null}
          {room.gameSlug === "misi-pulau" && room.activeMatchId && (room.status === "starting" || room.status === "finished") ? <button className="lounge-enter" onClick={() => router.push("/games/misi-pulau?roomId=" + room.id + "&matchId=" + room.activeMatchId)}>{room.status === "finished" ? "LIHAT HASIL MISI →" : "LANJUTKAN MISI →"}</button> : null}
          <button className="lounge-leave-button" disabled={roomBusy} onClick={() => void leaveRoom()}>KELUAR & GANTI ROOM</button>
        </div>
      </div>
      {roomError ? <p className="lounge-room-feedback" role="status">{roomError}</p> : null}
    </section>
  </main>;
}
