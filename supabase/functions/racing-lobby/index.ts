import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { normalizeMessageText } from "../_shared/message-validation.js";

// Keep this server-side allowlist aligned with lib/games/room-catalog.json.
const SELECTABLE_ROOM_GAME_SLUGS = new Set(["grisan-circuit", "misi-pulau", "dikejar-macan", "charlie-sirkus-3d"]);
function isSelectableRoomGame(slug: string) {
  return SELECTABLE_ROOM_GAME_SLUGS.has(slug);
}

async function requireActiveRoomGame(admin: any, slug: string): Promise<Response | null> {
  const { data: game, error } = await admin.from("universe_games")
    .select("slug").eq("slug", slug).eq("is_active", true).maybeSingle();
  if (error) return reply({ error: "Status game belum dapat diperiksa. Coba lagi." }, 503);
  if (!game) return reply({ error: "Game ini belum tersedia untuk dimainkan." }, 409);
  return null;
}

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

type RoomRow = {
  id: string; room_code: string; host_player_id: string; grade: number; game_slug: string; active_match_id: string | null;
  max_players: number; status: string; created_at: string; expires_at: string;
  started_at: string | null;
};
type MemberRow = { room_id: string; player_id: string; is_ready: boolean; joined_at: string };
type ProfileRow = { id: string; display_name: string; avatar_key: string; avatar_config: Record<string,string> };

type RaceAttemptRow = { player_id: string; status: string; correct_count: number; boost: number; elapsed_ms: number | null; created_at: string; completed_at: string | null; grid_position: number | null };

function roomView(room: RoomRow, members: MemberRow[], profiles: ProfileRow[], raceAttempts: RaceAttemptRow[] = []) {
 const byId = new Map(profiles.map(p => [p.id,p]));
 const elapsed = (a: RaceAttemptRow) => a.elapsed_ms ?? (a.completed_at ? Math.max(0,Date.parse(a.completed_at)-Date.parse(a.created_at)) : Number.MAX_SAFE_INTEGER);
 const score = (a: RaceAttemptRow) => a.correct_count * 10 + Math.floor(a.boost / 10);
 const displayName = (a: RaceAttemptRow) => byId.get(a.player_id)?.display_name || "Pemain";
 const ranked = raceAttempts.filter(a=>a.status==="completed").sort((a,b)=>b.correct_count-a.correct_count||score(b)-score(a)||elapsed(a)-elapsed(b)||displayName(a).localeCompare(displayName(b),"id"));
 const rank = new Map(ranked.map((a,i)=>[a.player_id,i+1]));
 return {id:room.id,roomCode:room.room_code,hostPlayerId:room.host_player_id,grade:room.grade,gameSlug:room.game_slug,activeMatchId:room.active_match_id,maxPlayers:room.max_players,status:room.status,startedAt:room.started_at,createdAt:room.created_at,expiresAt:room.expires_at,
 raceResults:raceAttempts.map(a=>({playerId:a.player_id,displayName:byId.get(a.player_id)?.display_name||"Pemain",gridPosition:a.grid_position,status:a.status,rank:rank.get(a.player_id)??null,correctCount:a.correct_count,boost:a.boost,elapsedMs:a.elapsed_ms??(a.completed_at?Math.max(0,Date.parse(a.completed_at)-Date.parse(a.created_at)):null)})).sort((a,b)=>(a.rank??99)-(b.rank??99)||(a.gridPosition??99)-(b.gridPosition??99)),
 players:members.map(m=>{const p=byId.get(m.player_id);return {playerId:m.player_id,displayName:p?.display_name||"Pemain",avatarKey:p?.avatar_key||"explorer-01",avatarConfig:p?.avatar_config||null,isReady:m.is_ready,isHost:m.player_id===room.host_player_id};})};
}

async function getRoom(admin: any, roomId: string) {
  const { data: room, error } = await admin.from("racing_rooms")
    .select("id,room_code,host_player_id,grade,game_slug,active_match_id,max_players,status,started_at,created_at,expires_at")
    .eq("id", roomId).maybeSingle();
  if (error) throw new Error("room_read_failed");
  if (!room) return null;
  const { data: members, error: memberError } = await admin.from("racing_room_players")
    .select("room_id,player_id,is_ready,joined_at").eq("room_id", roomId).order("joined_at", { ascending: true });
  if (memberError) throw new Error("member_read_failed");
  const ids = (members || []).map((member: MemberRow) => member.player_id);
  const { data: raceAttempts, error: raceAttemptsError } = await admin.from("racing_attempts")
    .select("player_id,status,correct_count,boost,elapsed_ms,created_at,completed_at,grid_position")
    .eq("room_id", roomId).eq("attempt_type", "race");
  if (raceAttemptsError) throw new Error("race_results_read_failed");
  const profileIds = [...new Set([...ids, ...((raceAttempts || []) as RaceAttemptRow[]).map((attempt) => attempt.player_id)])];
  const { data: profiles, error: profileError } = profileIds.length
    ? await admin.from("game_profiles").select("id,display_name,avatar_key,avatar_config").in("id", profileIds)
    : { data: [] as ProfileRow[], error: null };
  if (profileError) throw new Error("profile_read_failed");
  return roomView(room as RoomRow, (members || []) as MemberRow[], (profiles || []) as ProfileRow[], (raceAttempts || []) as RaceAttemptRow[]);
}

async function listRooms(admin: any) {
  const now = new Date().toISOString();
  const { data: rooms, error } = await admin.from("racing_rooms")
    .select("id,room_code,host_player_id,grade,game_slug,active_match_id,max_players,status,started_at,created_at,expires_at")
    .eq("status", "waiting").gt("expires_at", now).order("created_at", { ascending: false }).limit(12);
  if (error) throw new Error("room_list_failed");
  const visibleRooms = (rooms || []).filter((room: RoomRow) => isSelectableRoomGame(room.game_slug));
  if (!visibleRooms.length) return [];
  const ids = visibleRooms.map((room: RoomRow) => room.id);
  const { data: members, error: memberError } = await admin.from("racing_room_players")
    .select("room_id,player_id,is_ready,joined_at").in("room_id", ids).order("joined_at", { ascending: true });
  if (memberError) throw new Error("member_list_failed");
  const playerIds = [...new Set((members || []).map((member: MemberRow) => member.player_id))];
  const { data: profiles, error: profileError } = playerIds.length
    ? await admin.from("game_profiles").select("id,display_name,avatar_key,avatar_config").in("id", playerIds)
    : { data: [] as ProfileRow[], error: null };
  if (profileError) throw new Error("profile_list_failed");
  return visibleRooms.map((room: RoomRow) => roomView(
    room as RoomRow,
    ((members || []) as MemberRow[]).filter((member) => member.room_id === room.id),
    (profiles || []) as ProfileRow[],
  ));
}

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeRoomCode() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => CODE_CHARS[byte % CODE_CHARS.length]).join("");
}

async function cleanupExpiredRooms(admin: any) {
  const { error } = await admin.from("racing_rooms").delete()
    .eq("status", "waiting").lte("expires_at", new Date().toISOString());
  if (error) throw new Error("cleanup_failed");
}

// Best-effort per Edge Function instance; neither chat nor rate-limit history is persisted.
const chatWindows = new Map<string, number[]>();
function takeChatSlot(playerId: string) {
  const now = Date.now();
  const recent = (chatWindows.get(playerId) || []).filter((time) => now - time < 10000);
  if (recent.length >= 6 || (recent.length > 0 && now - recent[recent.length - 1] < 1000)) return false;
  recent.push(now);
  chatWindows.set(playerId, recent);
  if (chatWindows.size > 500) {
    for (const [id, times] of chatWindows) {
      if (!times.length || now - times[times.length - 1] > 60000) chatWindows.delete(id);
    }
  }
  return true;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Metode tidak diizinkan." }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const authHeader = req.headers.get("Authorization");
  if (!url || !anon || !service || !authHeader) return reply({ error: "Konfigurasi layanan belum lengkap." }, 500);

  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) return reply({ error: "Silakan masuk terlebih dahulu." }, 401);
  const auth = createClient(url, anon, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: userData, error: userError } = await auth.auth.getUser(token);
  if (userError || !userData.user) return reply({ error: "Sesi login tidak valid. Silakan masuk kembali." }, 401);

  const userId = userData.user.id;
  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: profile, error: profileError } = await admin.from("game_profiles")
    .select("role").eq("id", userId).maybeSingle();
  if (profileError || !profile || !["player", "admin"].includes(profile.role)) {
    return reply({ error: "Akun ini belum memiliki izin masuk lobby." }, 403);
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply({ error: "Permintaan tidak valid." }, 400); }
  const action = body.action;

  try {
  if (["create", "current"].includes(String(action))) await cleanupExpiredRooms(admin);
  if (action === "list") return reply({ rooms: await listRooms(admin) });

  if (action === "current") {
    const { data: membership, error: membershipError } = await admin.from("racing_room_players")
      .select("room_id").eq("player_id", userId).limit(1).maybeSingle();
    if (membershipError) return reply({ error: "Keanggotaan room belum dapat dimuat." }, 500);
    if (!membership) return reply({ room: null });
    const room = await getRoom(admin, membership.room_id);
    return reply({ room });
  }

  if (action === "create") {
    const grade = Number(body.grade ?? 3);
    const gameSlug = typeof body.gameSlug === "string" ? body.gameSlug : "";
    if (![3, 4, 5, 6].includes(grade)) return reply({ error: "Kelas room tidak valid." }, 400);
    if (!isSelectableRoomGame(gameSlug)) return reply({ error: "Game room belum tersedia untuk dimainkan." }, 400);
    const inactiveGame = await requireActiveRoomGame(admin, gameSlug);
    if (inactiveGame) return inactiveGame;

    for (let attempt = 0; attempt < 5; attempt++) {
      const { data: roomId, error } = await admin.rpc("create_racing_room", {
        p_room_code: makeRoomCode(), p_host_player_id: userId, p_grade: grade, p_game_slug: gameSlug,
      });
      if (error) {
        if (error.message?.includes("already_in_room")) {
          return reply({ error: "Keluar dari room sebelumnya sebelum membuat room baru." }, 409);
        }
        return reply({ error: "Room belum dapat dibuat. Coba lagi." }, 500);
      }
      if (!roomId) continue;
      const room = await getRoom(admin, roomId as string);
      if (!room) return reply({ error: "Room dibuat, tetapi datanya belum dapat dimuat." }, 500);
      return reply({ room });
    }
    return reply({ error: "Kode room sedang padat. Coba buat room sekali lagi." }, 503);
  }

  if (action === "join") {
    const code = typeof body.roomCode === "string" ? body.roomCode.trim().toUpperCase() : "";
    if (!/^[A-HJ-NP-Z2-9]{6}$/.test(code)) return reply({ error: "Masukkan kode room 6 karakter." }, 400);
    const { data: room, error } = await admin.from("racing_rooms")
      .select("id,game_slug").eq("room_code", code).eq("status", "waiting")
      .gt("expires_at", new Date().toISOString()).maybeSingle();
    if (error) return reply({ error: "Room belum dapat diperiksa. Coba lagi." }, 500);
    if (!room) return reply({ error: "Room tidak ditemukan atau sudah ditutup." }, 404);
    if (!isSelectableRoomGame(room.game_slug)) return reply({ error: "Game pada room ini belum tersedia." }, 409);
    const inactiveGame = await requireActiveRoomGame(admin, room.game_slug);
    if (inactiveGame) return inactiveGame;
    const { data: joined, error: joinError } = await admin.rpc("join_racing_room", {
      p_room_id: room.id, p_player_id: userId,
    });
    if (joinError) return reply({ error: "Belum dapat bergabung ke room." }, 500);
    const result = String(joined);
    if (result === "full") return reply({ error: "Room sudah penuh." }, 409);
    if (result === "already_in_room") return reply({ error: "Keluar dari room sebelumnya terlebih dahulu." }, 409);
    if (result === "closed" || result === "not_found") return reply({ error: "Room sudah tidak menerima pemain." }, 409);
    return reply({ room: await getRoom(admin, room.id) });
  }

  if (action === "start_hub_game_room") {
    const roomId = typeof body.roomId === "string" ? body.roomId : "";
    if (!/^[0-9a-f-]{36}$/i.test(roomId)) return reply({ error: "Room tidak valid." }, 400);
    const room = await getRoom(admin, roomId);
    if (!room || !["dikejar-macan", "charlie-sirkus-3d"].includes(room.gameSlug)) {
      return reply({ error: "Room Hub Game tidak ditemukan." }, 404);
    }
    const inactiveGame = await requireActiveRoomGame(admin, room.gameSlug);
    if (inactiveGame) return inactiveGame;
    if (room.hostPlayerId !== userId || !room.players.some((member) => member.playerId === userId)) {
      return reply({ error: "Hanya host room yang dapat memulai game." }, 403);
    }
    if (room.status !== "waiting" || Date.parse(room.expiresAt) <= Date.now()) {
      return reply({ error: "Room sudah dimulai, kedaluwarsa, atau ditutup." }, 409);
    }
    if (room.players.length < 2 || room.players.length > 15) {
      return reply({ error: "Game bersama membutuhkan 2–15 pemain." }, 409);
    }

    const matchId = crypto.randomUUID();
    const startedAt = new Date().toISOString();
    const { data: changed, error: startError } = await admin.from("racing_rooms")
      .update({ status: "starting", started_at: startedAt, active_match_id: matchId, updated_at: startedAt })
      .eq("id", roomId).eq("status", "waiting").eq("host_player_id", userId).select("id").maybeSingle();
    if (startError || !changed) return reply({ error: "Room belum dapat dimulai. Segarkan room lalu coba lagi." }, 409);

    const channel = admin.channel("racing-room:" + roomId, {
      config: { private: true, broadcast: { self: false } },
    });
    let sent = "error";
    try {
      sent = await channel.send({
        type: "broadcast",
        event: "game_start",
        payload: { type: "game_start", roomId, matchId, hostPlayerId: userId, gameSlug: room.gameSlug },
      });
    } catch {
      sent = "error";
    } finally {
      await admin.removeChannel(channel);
    }
    if (sent !== "ok") {
      await admin.from("racing_rooms")
        .update({ status: "waiting", started_at: null, active_match_id: null, updated_at: new Date().toISOString() })
        .eq("id", roomId).eq("status", "starting").eq("active_match_id", matchId).eq("host_player_id", userId);
      return reply({ error: "Sinyal mulai belum terkirim. Room dikembalikan ke daftar tunggu; coba lagi." }, 503);
    }
    return reply({ started: true, roomId, matchId, gameSlug: room.gameSlug });
  }

  if (action === "start_misi_pulau") {
    const roomId = typeof body.roomId === "string" ? body.roomId : "";
    if (!/^[0-9a-f-]{36}$/i.test(roomId)) return reply({ error: "Room tidak valid." }, 400);
    const room = await getRoom(admin, roomId);
    if (!room || room.gameSlug !== "misi-pulau") return reply({ error: "Room Misi Pulau tidak ditemukan." }, 404);
    const inactiveGame = await requireActiveRoomGame(admin, "misi-pulau");
    if (inactiveGame) return inactiveGame;
    if (room.hostPlayerId !== userId || !room.players.some((member) => member.playerId === userId)) return reply({ error: "Hanya host room yang dapat memulai Misi Pulau." }, 403);
    if (room.status !== "waiting" || Date.parse(room.expiresAt) <= Date.now()) return reply({ error: "Room sudah dimulai, kedaluwarsa, atau ditutup." }, 409);
    if (room.players.length < 1 || room.players.length > 15) return reply({ error: "Misi Pulau mendukung 1–15 pemain." }, 409);

    const matchId = crypto.randomUUID();
    const startedAt = new Date().toISOString();
    const { data: changed, error: startError } = await admin.from("racing_rooms")
      .update({ status: "starting", started_at: startedAt, active_match_id: matchId, updated_at: startedAt })
      .eq("id", roomId).eq("status", "waiting").eq("host_player_id", userId).select("id").maybeSingle();
    if (startError || !changed) return reply({ error: "Room belum dapat dimulai. Segarkan room lalu coba lagi." }, 409);

    const channel = admin.channel("racing-room:" + roomId, {
      config: { private: true, broadcast: { self: false } },
    });
    let sent = "error";
    try {
      sent = await channel.send({
        type: "broadcast",
        event: "game_start",
        payload: { type: "game_start", roomId, matchId, hostPlayerId: userId },
      });
    } catch {
      sent = "error";
    } finally {
      await admin.removeChannel(channel);
    }
    if (sent !== "ok") {
      await admin.from("racing_rooms")
        .update({ status: "waiting", started_at: null, active_match_id: null, updated_at: new Date().toISOString() })
        .eq("id", roomId).eq("status", "starting").eq("active_match_id", matchId).eq("host_player_id", userId);
      return reply({ error: "Sinyal mulai belum terkirim. Room dikembalikan ke daftar tunggu; coba lagi." }, 503);
    }
    return reply({ started: true, roomId, matchId });
  }

  if (action === "finish_misi_pulau") {
    const roomId = typeof body.roomId === "string" ? body.roomId : "";
    if (!/^[0-9a-f-]{36}$/i.test(roomId)) return reply({ error: "Room tidak valid." }, 400);
    const room = await getRoom(admin, roomId);
    if (!room || room.gameSlug !== "misi-pulau") return reply({ error: "Room Misi Pulau tidak ditemukan." }, 404);
    if (room.hostPlayerId !== userId || !room.players.some((member) => member.playerId === userId)) return reply({ error: "Hanya host room yang dapat menutup Misi Pulau." }, 403);
    if (room.status === "finished") return reply({ finished: true, duplicate: true });
    if (room.status !== "starting") return reply({ error: "Status permainan tidak sesuai." }, 409);
    const now = new Date().toISOString();
    const { data: changed, error: finishError } = await admin.from("racing_rooms")
      .update({ status: "finished", updated_at: now })
      .eq("id", roomId).eq("status", "starting").eq("host_player_id", userId).select("id").maybeSingle();
    if (finishError || !changed) return reply({ error: "Status selesai belum dapat disimpan." }, 409);
    const channel = admin.channel("racing-room:" + roomId, {
      config: { private: true, broadcast: { self: false } },
    });
    try { await channel.send({ type: "broadcast", event: "room_changed", payload: { roomId } }); }
    finally { await admin.removeChannel(channel); }
    return reply({ finished: true });
  }

  if (action === "chat") {
    const roomId = typeof body.roomId === "string" ? body.roomId : "";
    if (!/^[0-9a-f-]{36}$/i.test(roomId)) return reply({ error: "Room tidak valid." }, 400);
    const rawText = typeof body.text === "string" ? body.text : "";
    const text = rawText.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
    if (!text || text.length > 120) return reply({ error: "Pesan harus 1–120 karakter." }, 400);
    if (/https?:\/\/|www\./i.test(text)) return reply({ error: "Tautan tidak diperbolehkan di chat room." }, 400);
    const room = await getRoom(admin, roomId);
    const member = room?.players.find((entry) => entry.playerId === userId);
    if (!room || !member) return reply({ error: "Kamu bukan anggota room ini." }, 403);
    if (room.status !== "waiting" || Date.parse(room.expiresAt) <= Date.now()) {
      return reply({ error: "Room ini sudah tidak menerima chat." }, 409);
    }
    if (!takeChatSlot(userId)) return reply({ error: "Tunggu sebentar sebelum mengirim pesan lagi." }, 429);
    const message = {
      id: crypto.randomUUID(), playerId: userId, displayName: member.displayName,
      text, announcement: body.announcement === true,
    };
    const channel = admin.channel("racing-room:" + roomId, {
      config: { private: true, broadcast: { self: false } },
    });
    let sendResult: string;
    try {
      sendResult = await channel.send({ type: "broadcast", event: "chat_message", payload: message });
    } catch {
      await admin.removeChannel(channel);
      return reply({ error: "Pesan belum terkirim. Coba lagi." }, 503);
    }
    await admin.removeChannel(channel);
    if (sendResult !== "ok") return reply({ error: "Pesan belum terkirim. Coba lagi." }, 503);
    return reply({ message });
  }

  if (["get", "ready", "leave"].includes(String(action))) {
    const roomId = typeof body.roomId === "string" ? body.roomId : "";
    if (!/^[0-9a-f-]{36}$/i.test(roomId)) return reply({ error: "Room tidak valid." }, 400);

    // Exit is deliberately independent from the room snapshot. A stale UI,
    // missing membership row, or already-deleted room must not trap the player.
    if (action === "leave") {
      const { data: leaveResult, error: leaveError } = await admin.rpc("leave_racing_room", {
        p_room_id: roomId, p_player_id: userId,
      });
      if (leaveError) return reply({ error: "Belum dapat keluar dari room. Coba lagi." }, 500);
      const result = String(leaveResult);
      if (!["left", "room_deleted", "not_member", "not_found"].includes(result)) {
        return reply({ error: "Status keluar room belum dapat dipastikan. Coba segarkan." }, 409);
      }
      return reply({ left: true, alreadyLeft: result === "not_member" || result === "not_found" });
    }

    const room = await getRoom(admin, roomId);
    if (action === "get" && room?.status === "waiting" && Date.parse(room.expiresAt) <= Date.now()) { await cleanupExpiredRooms(admin); return reply({ room: null }); }
    if (!room && action === "get") return reply({ room: null });
    if (!room || !room.players.some((member) => member.playerId === userId)) {
      return reply({ error: "Kamu bukan anggota room ini." }, 403);
    }
    if (action === "get") return reply({ room });

    if (action === "ready") {
      if (room.status !== "waiting") return reply({ error: "Room sudah tidak dalam status menunggu." }, 409);
      if (typeof body.isReady !== "boolean") return reply({ error: "Status siap tidak valid." }, 400);
      const { data, error } = await admin.from("racing_room_players")
        .update({ is_ready: body.isReady })
        .eq("room_id", roomId).eq("player_id", userId)
        .select("player_id").maybeSingle();
      if (error) return reply({ error: "Status siap belum dapat disimpan." }, 500);
      if (!data) return reply({ error: "Keanggotaan room sudah berubah. Muat ulang room." }, 409);
      return reply({ room: await getRoom(admin, roomId) });
    }
  }

  return reply({ error: "Aksi lobby tidak dikenal." }, 400);
  } catch {
    return reply({ error: "Data room belum dapat dimuat. Coba lagi." }, 500);
  }
});
