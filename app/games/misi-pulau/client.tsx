"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import MisiPulauWorld from "./world";
import {
  applyMissionEvent,
  createMissionState,
  getMissionLayout,
  type MissionEvent,
  type MissionState,
} from "../../../lib/games/misi-pulau-core.mjs";
import {
  createMissionActionMessage,
  createMissionSnapshotMessage,
  canPlayMissionRoom,
  validateMissionActionMessage,
  validateMissionSnapshotMessage,
} from "../../../lib/games/misi-pulau-room-protocol.mjs";

type RoomPlayer = { playerId: string; displayName: string };
type RoomSnapshot = {
  id: string;
  gameSlug: string;
  hostPlayerId: string;
  status: string;
  players: RoomPlayer[];
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const RESULT_POINTS = 50;

export default function MisiPulauPage() {
  const search = useSearchParams();
  const roomId = search.get("roomId") ?? "";
  const matchId = search.get("matchId") ?? "";
  const supabase = useMemo(() => createClient(), []);
  const [playerId, setPlayerId] = useState("");
  const [hostPlayerId, setHostPlayerId] = useState("");
  const [players, setPlayers] = useState<RoomPlayer[]>([]);
  const [gameState, setGameState] = useState<MissionState | null>(null);
  const [roomStatus, setRoomStatus] = useState("starting");
  const [channelReady, setChannelReady] = useState(false);
  const [authoritativeStateReady, setAuthoritativeStateReady] = useState(false);
  const authoritativeStateReadyRef = useRef(false);
  const [hostOnline, setHostOnline] = useState(false);
  const [pendingAction, setPendingAction] = useState(false);
  const [onlinePlayerIds, setOnlinePlayerIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [answer, setAnswer] = useState("");
  const [hudPanel, setHudPanel] = useState<"map" | "team" | "help" | null>(null);
  const [error, setError] = useState("");
  const [resultSaved, setResultSaved] = useState(false);
  const [resultPoints, setResultPoints] = useState(0);
  const [resultError, setResultError] = useState("");
  const [saving, setSaving] = useState(false);
  const channelRef = useRef<any>(null);
  const stateRef = useRef<MissionState | null>(null);
  const currentPlayerIdRef = useRef("");
  const currentHostIdRef = useRef("");
  const aliveRef = useRef(true);
  const savedRef = useRef(false);
  const savingRef = useRef(false);
  const finishStartedRef = useRef(false);
  const pendingActionRef = useRef<any>(null);
  const sendPendingActionRef = useRef<(() => Promise<void>) | null>(null);
  const pendingActionRetryTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pendingSendBusyRef = useRef(false);

  const isHost = Boolean(playerId && hostPlayerId && playerId === hostPlayerId);
  const playerNames = useMemo(() => new Map(players.map((player) => [player.playerId, player.displayName])), [players]);
  const currentTurnId = gameState?.playerIds[gameState.turnIndex] ?? "";
  const currentTurnName = playerNames.get(currentTurnId) ?? "Pemain";
  const myTurn = Boolean(playerId && currentTurnId === playerId);
  const offlineTurnAssist = Boolean(isHost && currentTurnId && !onlinePlayerIds.includes(currentTurnId));
  const canPlay = canPlayMissionRoom({
    gameStatus: gameState?.status,
    roomStatus,
    channelReady,
    authoritativeStateReady,
    myTurn,
    offlineTurnAssist,
  });
  const layout = useMemo(() => matchId && UUID.test(matchId) ? getMissionLayout(matchId) : null, [matchId]);

  const commitState = useCallback((next: MissionState, currentHostId: string, currentRoomId: string) => {
    stateRef.current = next;
    setGameState(next);
    if (currentPlayerIdRef.current && currentPlayerIdRef.current === currentHostId && typeof window !== "undefined") {
      try {
        const snapshot = createMissionSnapshotMessage(currentRoomId, currentHostId, next);
        window.sessionStorage.setItem("misi-pulau:" + currentRoomId + ":" + next.matchId, JSON.stringify(snapshot));
      } catch {
        setError("Penyimpanan sesi browser tidak tersedia. Jangan tutup tab host selama permainan.");
      }
    }
  }, []);

  const saveResult = useCallback(async () => {
    if (savedRef.current || savingRef.current || stateRef.current?.status !== "won") return;
    savingRef.current = true;
    setSaving(true);
    setResultError("");
    try {
      const rpc = (supabase as unknown as {
        rpc: (name: string, args: Record<string, unknown>) => PromiseLike<{
          data: unknown;
          error: { message: string } | null;
        }>;
      }).rpc.bind(supabase);
      const { data, error: rpcError } = await rpc("record_universe_game_result", {
        p_game_slug: "misi-pulau",
        p_run_id: matchId,
        p_points: RESULT_POINTS,
        p_score: RESULT_POINTS,
        p_correct_count: 3,
        p_total_questions: 3,
      });
      if (rpcError) throw rpcError;
      const response = data as { pointsAwarded?: number } | null;
      savedRef.current = true;
      setResultSaved(true);
      setResultPoints(Number(response?.pointsAwarded ?? RESULT_POINTS));
    } catch {
      setResultError("Hasil belum tersimpan. Permainan tidak perlu diulang; tekan Coba Simpan Lagi.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }, [matchId, supabase]);

  const finishRoom = useCallback(async () => {
    if (!isHost || finishStartedRef.current) return;
    finishStartedRef.current = true;
    const { data, error: invokeError } = await supabase.functions.invoke("racing-lobby", {
      body: { action: "finish_misi_pulau", roomId },
    });
    if (invokeError || data?.error) {
      finishStartedRef.current = false;
      setError(data?.error || invokeError?.message || "Status selesai room belum tersimpan.");
      return;
    }
    setRoomStatus("finished");
  }, [isHost, roomId, supabase]);

  useEffect(() => {
    aliveRef.current = true;
    if (!UUID.test(roomId) || !UUID.test(matchId)) {
      setError("Tautan permainan tidak valid. Kembali ke Lounge dan masuk melalui room.");
      setLoading(false);
      return () => { aliveRef.current = false; };
    }

    let channel: any = null;
    let syncRetryTimer: ReturnType<typeof setInterval> | null = null;
    const initialize = async () => {
      try {
        const { data: auth, error: authError } = await supabase.auth.getUser();
        if (authError || !auth.user) throw new Error("Silakan masuk kembali ke akun pemain.");
        const userId = auth.user.id;
        if (!aliveRef.current) return;
        setPlayerId(userId);
        currentPlayerIdRef.current = userId;

        const { data: lobbyData, error: lobbyError } = await supabase.functions.invoke("racing-lobby", {
          body: { action: "get", roomId },
        });
        if (lobbyError || lobbyData?.error) throw new Error(lobbyData?.error || lobbyError?.message || "Room belum dapat dimuat.");
        const room = lobbyData?.room as RoomSnapshot | null;
        if (!room || room.id !== roomId || room.gameSlug !== "misi-pulau") {
          throw new Error("Room ini bukan room Misi Pulau yang aktif.");
        }
        if (!room.players.some((member) => member.playerId === userId)) {
          throw new Error("Akun ini bukan anggota room tersebut.");
        }
        if (!["starting", "finished"].includes(room.status)) {
          throw new Error("Misi belum dimulai oleh host. Kembali ke Lounge.");
        }
        const ids = room.players.map((member) => member.playerId);
        if (ids.length < 1 || ids.length > 15 || new Set(ids).size !== ids.length) {
          throw new Error("Misi Pulau mendukung 1–15 pemain dengan ID unik.");
        }
        if (!aliveRef.current) return;
        setPlayers(room.players);
        setHostPlayerId(room.hostPlayerId);
        currentHostIdRef.current = room.hostPlayerId;
        setRoomStatus(room.status);

        let initial = createMissionState(matchId, ids);
        if (userId === room.hostPlayerId) {
          try {
            const stored = window.sessionStorage.getItem("misi-pulau:" + roomId + ":" + matchId);
            if (stored) {
              const snapshot = JSON.parse(stored);
              if (validateMissionSnapshotMessage(snapshot, {
                roomId, hostPlayerId: room.hostPlayerId, matchId, playerIds: ids,
              }) === null) initial = snapshot.state as MissionState;
            }
          } catch {
            // A fresh deterministic state is safer than trusting an unreadable snapshot.
          }
        }
        commitState(initial, room.hostPlayerId, roomId);
        setAuthoritativeStateReady(userId === room.hostPlayerId);
        authoritativeStateReadyRef.current = userId === room.hostPlayerId;

        const { data: session, error: sessionError } = await supabase.auth.getSession();
        if (sessionError || !session.session?.access_token || session.session.user.id !== userId) {
          throw new Error("Sesi login belum siap untuk menghubungkan permainan.");
        }
        await supabase.realtime.setAuth(session.session.access_token);
        if (!aliveRef.current) return;

        channel = supabase.channel("racing-room:" + roomId, {
          config: {
            private: true,
            broadcast: { self: false, ack: true },
            presence: { key: userId },
          },
        });
        channelRef.current = channel;

        const publishSnapshot = async (snapshotState: MissionState) => {
          if (userId !== room.hostPlayerId || !channel) return;
          const payload = createMissionSnapshotMessage(roomId, room.hostPlayerId, snapshotState);
          // A broadcast ACK timeout is not proof that the state was lost. Keep the
          // host snapshot locally; guests repeat sync_request until they receive it.
          for (let attempt = 0; attempt < 2; attempt++) {
            const result = await channel.send({ type: "broadcast", event: "state_sync", payload });
            if (result === "ok") return;
            if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 350));
          }
        };
        const requestSnapshot = async () => {
          if (!channel || userId === room.hostPlayerId || !aliveRef.current) return;
          await channel.send({
            type: "broadcast",
            event: "sync_request",
            payload: { type: "sync_request", roomId, requesterId: userId },
          });
        };

        const sendPendingAction = async () => {
          const pending = pendingActionRef.current;
          if (!pending || !channel || userId === room.hostPlayerId || !aliveRef.current || pendingSendBusyRef.current) return;
          pendingSendBusyRef.current = true;
          try {
          for (let attempt = 0; attempt < 2; attempt++) {
            const sent = await channel.send({ type: "broadcast", event: "turn_action", payload: pending });
            if (sent === "ok") return;
            if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 400));
          }
          if (aliveRef.current) setError("Koneksi sedang dipulihkan. Langkah akan dikirim ulang otomatis.");
          } finally {
            pendingSendBusyRef.current = false;
          }
        };
        sendPendingActionRef.current = sendPendingAction;

        const applyOnHost = async (payload: unknown) => {
          const current = stateRef.current;
          if (userId !== room.hostPlayerId || !current) return;
          const invalid = validateMissionActionMessage(payload, { roomId, state: current, hostPlayerId: room.hostPlayerId });
          if (invalid) {
            await publishSnapshot(current);
            return;
          }
          const applied = applyMissionEvent(current, payload as MissionEvent);
          if (!applied.ok) {
            await publishSnapshot(current);
            return;
          }
          commitState(applied.state, room.hostPlayerId, roomId);
          await publishSnapshot(applied.state);
        };

        channel.on("broadcast", { event: "turn_action" }, ({ payload }: { payload: unknown }) => {
          if (aliveRef.current && userId === room.hostPlayerId) void applyOnHost(payload);
        });
        channel.on("broadcast", { event: "sync_request" }, ({ payload }: { payload: any }) => {
          if (!aliveRef.current || userId !== room.hostPlayerId || !payload
            || payload.type !== "sync_request" || payload.roomId !== roomId
            || !ids.includes(payload.requesterId)) return;
          const current = stateRef.current;
          if (current) void publishSnapshot(current);
        });
        channel.on("broadcast", { event: "state_sync" }, ({ payload }: { payload: any }) => {
          if (!aliveRef.current || userId === room.hostPlayerId) return;
          const current = stateRef.current;
          const invalid = validateMissionSnapshotMessage(payload, {
            roomId, hostPlayerId: room.hostPlayerId, matchId, playerIds: ids,
            lastSeq: current?.seq ?? -1,
          });
          if (invalid) return;
          commitState(payload.state as MissionState, room.hostPlayerId, roomId);
          const pending = pendingActionRef.current;
          if (pending && payload.state.seq >= pending.seq) {
            pendingActionRef.current = null;
            setPendingAction(false);
            if (pendingActionRetryTimerRef.current) {
              clearInterval(pendingActionRetryTimerRef.current);
              pendingActionRetryTimerRef.current = null;
            }
          }
          setAuthoritativeStateReady(true);
          authoritativeStateReadyRef.current = true;
          setError("");
          if (syncRetryTimer) { clearInterval(syncRetryTimer); syncRetryTimer = null; }
        });
        channel.on("presence", { event: "sync" }, () => {
          if (!aliveRef.current || !channel) return;
          const onlineIds = Object.keys(channel.presenceState());
          setOnlinePlayerIds(onlineIds);
          setHostOnline(onlineIds.includes(room.hostPlayerId));
        });
        channel.on("broadcast", { event: "room_changed" }, () => {
          if (!aliveRef.current) return;
          void supabase.functions.invoke("racing-lobby", { body: { action: "get", roomId } })
            .then(({ data }) => { if (aliveRef.current && data?.room?.status) setRoomStatus(data.room.status); });
        });
        channel.subscribe(async (status: string) => {
          if (!aliveRef.current) return;
          if (status === "SUBSCRIBED") {
            if (userId !== room.hostPlayerId) {
              setAuthoritativeStateReady(false);
              authoritativeStateReadyRef.current = false;
            } else {
              setAuthoritativeStateReady(true);
              authoritativeStateReadyRef.current = true;
            }
            setChannelReady(true);
            setError("");
            const tracked = await channel.track({ playerId: userId });
            if (tracked === "ok" && aliveRef.current) {
              const onlineIds = Object.keys(channel.presenceState());
              setOnlinePlayerIds(onlineIds);
              setHostOnline(onlineIds.includes(room.hostPlayerId));
            }
            if (userId === room.hostPlayerId) {
              const current = stateRef.current;
              if (current) await publishSnapshot(current);
            } else {
              if (syncRetryTimer) clearInterval(syncRetryTimer);
              void requestSnapshot();
              if (pendingActionRef.current) void sendPendingAction();
              syncRetryTimer = setInterval(() => {
                if (!aliveRef.current || authoritativeStateReadyRef.current) return;
                void requestSnapshot();
              }, 2500);
            }
          } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
            setChannelReady(false);
            setHostOnline(false);
            if (userId !== room.hostPlayerId) {
              setAuthoritativeStateReady(false);
              authoritativeStateReadyRef.current = false;
            }
            if (aliveRef.current) setError("");
          }
        });
      } catch (err) {
        if (aliveRef.current) setError(err instanceof Error ? err.message : "Permainan belum dapat dimuat.");
      } finally {
        if (aliveRef.current) setLoading(false);
      }
    };

    void initialize();
    return () => {
      aliveRef.current = false;
      if (syncRetryTimer) clearInterval(syncRetryTimer);
      channelRef.current = null;
      sendPendingActionRef.current = null;
      if (pendingActionRetryTimerRef.current) {
        clearInterval(pendingActionRetryTimerRef.current);
        pendingActionRetryTimerRef.current = null;
      }
      setChannelReady(false);
      if (channel) void supabase.removeChannel(channel);
    };
  }, [roomId, matchId, supabase, commitState]);

  useEffect(() => {
    if (gameState?.status !== "won") return;
    if (isHost) void finishRoom();
    if (!savedRef.current && !savingRef.current) void saveResult();
  }, [gameState?.status, isHost, finishRoom, saveResult]);

  const submitAction = async (action: MissionEvent["action"]) => {
    const current = stateRef.current;
    const channel = channelRef.current;
    if (!current || !channel || !canPlay || !playerId || pendingActionRef.current) return;
    const event: MissionEvent = {
      matchId,
      seq: current.seq + 1,
      actorId: playerId,
      ...(offlineTurnAssist && !myTurn ? { turnPlayerId: currentTurnId } : {}),
      actionId: crypto.randomUUID(),
      action,
    };
    const payload = createMissionActionMessage(roomId, event);
    if (isHost) {
      const applied = applyMissionEvent(current, event);
      if (!applied.ok) return;
      commitState(applied.state, hostPlayerId, roomId);
      // Keep the host authoritative snapshot in sessionStorage; a guest will
      // automatically request it again if this broadcast ACK is delayed.
      await channel.send({
        type: "broadcast", event: "state_sync",
        payload: createMissionSnapshotMessage(roomId, hostPlayerId, applied.state),
      });
    } else {
      pendingActionRef.current = payload;
      setPendingAction(true);
      if (!pendingActionRetryTimerRef.current) {
        pendingActionRetryTimerRef.current = setInterval(() => {
          void sendPendingActionRef.current?.();
        }, 2500);
      }
      setError("");
      await sendPendingActionRef.current?.();
    }
  };

  const retrySave = () => { savedRef.current = false; void saveResult(); };
  const isWon = gameState?.status === "won";
  const disabledControls = !canPlay || pendingAction || Boolean(gameState?.challenge) || isWon;

  return (
    <main className="misi-pulau-page">
      <header className="misi-pulau-topbar">
        <Link href="/lounge">← KEMBALI KE LOUNGE</Link>
        <strong>🏝️ MISI PULAU</strong>
        <span>{loading ? "MEMUAT" : roomStatus === "finished" ? "SELESAI" : "ROOM BERSAMA"}</span>
      </header>
      <section className="misi-pulau-shell">
        <div className="misi-pulau-heading">
          <span>🌴 PETUALANGAN TIM</span>
          <h1>Temukan Harta Pulau!</h1>
          <p>Kerja sama, kumpulkan tiga artefak, pecahkan gerbang matematika, lalu menuju pintu keluar.</p>
        </div>
        <div className="misi-pulau-status">
          <span>ROOM {roomId.slice(0, 8).toUpperCase()}</span>
          <span>{players.length} PEMAIN</span>
          <span className={isHost || hostOnline ? "is-online" : "is-paused"}>{isHost || hostOnline ? "● HOST ONLINE" : "● MENUNGGU HOST"}</span>
        </div>
        {loading ? <div className="misi-pulau-panel">Menyiapkan peta petualangan…</div> : null}
        {error ? <div className="misi-pulau-error" role="status">{error}</div> : null}
        {gameState && layout ? (
          <>
            <div className="misi-pulau-players">
              {players.map((player, index) => (
                <div className={player.playerId === currentTurnId ? "misi-player is-turn" : "misi-player"} key={player.playerId}>
                  <span>{["🧭", "⭐", "🐚", "🌈"][index % 4]}</span>
                  <b>{player.displayName}</b>
                  {player.playerId === hostPlayerId ? <small>HOST</small> : null}
                  {player.playerId === currentTurnId ? <small>GILIRAN</small> : null}
                </div>
              ))}
            </div>
            <div className="misi-pulau-game-layout">
              <MisiPulauWorld
                state={gameState}
                playerName={playerNames.get(playerId) ?? "Penjelajah"}
                onMove={(direction) => void submitAction({ type: "move", direction })}
                disabled={disabledControls}
              />
              <aside className="misi-pulau-side">
                <div className="misi-pulau-turn">
                  <small>GILIRAN SEKARANG</small>
                  <strong>{currentTurnName}</strong>
                  <span>{pendingAction ? "Mengirim langkah..." : myTurn ? "Sekarang giliranmu!" : offlineTurnAssist ? "Pemain sedang offline. Host dapat membantu giliran ini." : "Bantu tim menyusun langkah."}</span>
                </div>
                <div className="misi-pulau-artifacts">
                  <small>ARTEFAK TERKUMPUL</small>
                  <strong>{gameState.artifacts.filter((item) => item.collected).length} / 3</strong>
                  <div>{gameState.artifacts.map((item) => <span key={item.id} className={item.collected ? "is-collected" : ""}>{item.id === "bintang" ? "⭐" : item.id === "kompas" ? "🧭" : "🐚"}</span>)}</div>
                </div>
                {gameState.challenge ? (
                  <form className="misi-pulau-challenge" onSubmit={(event) => {
                    event.preventDefault();
                    const value = Number(answer);
                    if (Number.isInteger(value) && value >= 0 && value <= 1000) {
                      void submitAction({ type: "answer", value });
                      setAnswer("");
                    }
                  }}>
                    <small>🔐 PECAHKAN GERBANG</small>
                    <strong>{gameState.challenge.question}</strong>
                    <input value={answer} onChange={(event) => setAnswer(event.target.value.replace(/[^0-9]/g, "").slice(0, 4))} inputMode="numeric" placeholder="Jawabanmu" aria-label="Jawaban matematika" disabled={!canPlay}/>
                    <button type="submit" disabled={!canPlay || answer === ""}>JAWAB</button>
                    {!myTurn && !offlineTurnAssist ? <span>Menunggu giliran {currentTurnName}.</span> : offlineTurnAssist ? <span>Host membantu giliran pemain yang offline.</span> : null}
                  </form>
                ) : (
                  <div className="misi-pulau-controls">
                    <small>KONTROL LANGKAH</small>
                    <div className="misi-direction-grid">
                      <button type="button" disabled={disabledControls} onClick={() => void submitAction({ type: "move", direction: "up" })}>↑</button>
                      <button type="button" disabled={disabledControls} onClick={() => void submitAction({ type: "move", direction: "left" })}>←</button>
                      <button type="button" disabled={disabledControls} onClick={() => void submitAction({ type: "move", direction: "down" })}>↓</button>
                      <button type="button" disabled={disabledControls} onClick={() => void submitAction({ type: "move", direction: "right" })}>→</button>
                    </div>
                    {!myTurn && !offlineTurnAssist ? <span>Giliran {currentTurnName}. Semua pemain bekerja sama!</span> : offlineTurnAssist ? <span>Host dapat membantu karena pemain sedang offline.</span> : null}
                  </div>
                )}
                <div className="misi-pulau-legend"><span>🌳 Rintangan</span><span>🔒 Gerbang</span><span>🚪 Pintu keluar</span></div>
              </aside>
            </div>
            {isWon ? (
              <section className="misi-pulau-victory">
                <span>🎉🏆🎉</span>
                <h2>Tim Hebat! Misi Berhasil!</h2>
                <p>Semua artefak terkumpul dan pulau berhasil dijelajahi.</p>
                {saving ? <small>Menyimpan hasil tim…</small> : resultSaved ? <strong>+{resultPoints} Poin Universe tercatat untuk akunmu.</strong> : null}
                {resultError ? <p role="alert">{resultError} <button type="button" onClick={retrySave}>COBA SIMPAN LAGI</button></p> : null}
                {isHost ? <><Link href="/lounge">SELESAI & KEMBALI KE LOUNGE</Link>{error ? <button type="button" onClick={() => void finishRoom()}>COBA SELESAIKAN ROOM</button> : null}</> : <Link href="/lounge">KEMBALI KE LOUNGE</Link>}
              </section>
            ) : (
              <div className="misi-pulau-footer">
                {hostOnline ? "Petualangan tim sedang berlangsung." : "Koneksi host dapat pulih otomatis; langkah tertunda akan dikirim ulang."}
                <span>SETIAP LANGKAH BERGILIR · HASIL TIM DISIMPAN SAAT SELESAI</span>
              </div>
            )}
          </>
        ) : null}
      </section>
    </main>
  );
}
