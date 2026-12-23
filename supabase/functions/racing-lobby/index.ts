import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

type RoomRow = {
  id: string; room_code: string; host_player_id: string; grade: number;
  max_players: number; status: string; created_at: string; expires_at: string;
  grid_mode: "qualification" | "solo_best" | "random"; started_at: string | null;
};
type MemberRow = { room_id: string; player_id: string; is_ready: boolean; joined_at: string };
type ProfileRow = { id: string; display_name: string; avatar_key: string; avatar_config: Record<string,string> };

type QualificationRow = { player_id: string; status: string; correct_count: number; boost: number; elapsed_ms: number | null; created_at: string; completed_at: string | null };
type RaceAttemptRow = QualificationRow & { grid_position: number | null };

function roomView(room: RoomRow, members: MemberRow[], profiles: ProfileRow[], qualifications: QualificationRow[] = [], soloBests: QualificationRow[] = [], raceAttempts: RaceAttemptRow[] = []) {
  const qualificationByPlayer = new Map(qualifications.map((attempt) => [attempt.player_id, attempt]));
  const soloBestByPlayer = new Map(soloBests.map((attempt) => [attempt.player_id, attempt]));
  const byId = new Map(profiles.map((profile) => [profile.id, profile]));
  const elapsed = (attempt: QualificationRow) => attempt.elapsed_ms ?? (attempt.completed_at ? Math.max(0, Date.parse(attempt.completed_at) - Date.parse(attempt.created_at)) : Number.MAX_SAFE_INTEGER);
  const ranked = qualifications.filter((attempt) => attempt.status === "completed")
    .sort((a, b) => b.correct_count - a.correct_count || elapsed(a) - elapsed(b) || b.boost - a.boost || a.player_id.localeCompare(b.player_id));
  const rankByPlayer = new Map(ranked.map((attempt, index) => [attempt.player_id, index + 1]));
  const raceRanked = raceAttempts.filter((attempt) => attempt.status === "completed").sort((a, b) => b.correct_count - a.correct_count || elapsed(a) - elapsed(b) || b.boost - a.boost || (a.grid_position || 99) - (b.grid_position || 99));
  const raceRankByPlayer = new Map(raceRanked.map((attempt, index) => [attempt.player_id, index + 1]));
  return {
    id: room.id,
    roomCode: room.room_code,
    hostPlayerId: room.host_player_id,
    grade: room.grade,
    maxPlayers: room.max_players,
    status: room.status,
    gridMode: room.grid_mode,
    startedAt: room.started_at,
    createdAt: room.created_at,
    expiresAt: room.expires_at,
    raceResults: raceAttempts.map((attempt) => {
      const profile = byId.get(attempt.player_id);
      return { playerId: attempt.player_id, displayName: profile?.display_name || "Pemain", gridPosition: attempt.grid_position, status: attempt.status, rank: raceRankByPlayer.get(attempt.player_id) ?? null, correctCount: attempt.correct_count, boost: attempt.boost, elapsedMs: attempt.elapsed_ms ?? (attempt.completed_at ? Math.max(0, Date.parse(attempt.completed_at) - Date.parse(attempt.created_at)) : null) };
    }).sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99) || (a.gridPosition ?? 99) - (b.gridPosition ?? 99)),
    players: members.map((member) => {
      const profile = byId.get(member.player_id);
      return {
        playerId: member.player_id,
        displayName: profile?.display_name || "Pemain",
        avatarKey: profile?.avatar_key || "explorer-01",
        avatarConfig: profile?.avatar_config || null,
        isReady: member.is_ready,
        isHost: member.player_id === room.host_player_id,
        qualificationStatus: qualificationByPlayer.get(member.player_id)?.status === "completed" ? "qualified"
          : qualificationByPlayer.get(member.player_id)?.status === "failed" ? "failed"
          : qualificationByPlayer.get(member.player_id)?.status === "active" ? "in_progress" : "not_started",
        qualificationRank: rankByPlayer.get(member.player_id) ?? null,
        qualificationCorrect: qualificationByPlayer.get(member.player_id)?.correct_count ?? null,
        qualificationBoost: qualificationByPlayer.get(member.player_id)?.boost ?? null,
        qualificationElapsedMs: (() => {
          const attempt = qualificationByPlayer.get(member.player_id);
          if (!attempt || attempt.status !== "completed") return null;
          return attempt.elapsed_ms ?? (attempt.completed_at ? Math.max(0, Date.parse(attempt.completed_at) - Date.parse(attempt.created_at)) : null);
        })(),
        soloBestStatus: soloBestByPlayer.has(member.player_id) ? "available" : "random_fallback",
        soloBestCorrect: soloBestByPlayer.get(member.player_id)?.correct_count ?? null,
        soloBestBoost: soloBestByPlayer.get(member.player_id)?.boost ?? null,
      };
    }),
  };
}

async function getRoom(admin: any, roomId: string) {
  const { data: room, error } = await admin.from("racing_rooms")
    .select("id,room_code,host_player_id,grade,max_players,status,grid_mode,started_at,created_at,expires_at")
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
  const { data: qualifications, error: qualificationError } = room.grid_mode === "qualification"
    ? await admin.from("racing_attempts").select("player_id,status,correct_count,boost,elapsed_ms,created_at,completed_at")
      .eq("room_id", roomId).eq("attempt_type", "qualification")
    : { data: [] as QualificationRow[], error: null };
  if (qualificationError) throw new Error("qualification_read_failed");
  const { data: soloBests, error: soloBestError } = room.grid_mode === "solo_best" && ids.length
    ? await admin.from("racing_attempts").select("player_id,status,correct_count,boost,elapsed_ms,created_at,completed_at")
      .in("player_id", ids).is("room_id", null).eq("attempt_type", "practice").eq("status", "completed")
      .eq("question->>grade", String(room.grade)).order("correct_count", { ascending: false }).order("elapsed_ms", { ascending: true })
    : { data: [] as QualificationRow[], error: null };
  if (soloBestError) throw new Error("solo_best_read_failed");
  const bestByPlayer = new Map<string, QualificationRow>();
  const soloBestRows = ((soloBests || []) as QualificationRow[]).sort((a, b) => {
    const duration = (item: QualificationRow) => item.elapsed_ms ?? (item.completed_at ? Math.max(0, Date.parse(item.completed_at) - Date.parse(item.created_at)) : Number.MAX_SAFE_INTEGER);
    return b.correct_count - a.correct_count || duration(a) - duration(b) || b.boost - a.boost
      || Date.parse(a.completed_at || a.created_at) - Date.parse(b.completed_at || b.created_at) || a.player_id.localeCompare(b.player_id);
  });
  for (const attempt of soloBestRows) {
    if (!bestByPlayer.has(attempt.player_id)) bestByPlayer.set(attempt.player_id, attempt);
  }
  return roomView(room as RoomRow, (members || []) as MemberRow[], (profiles || []) as ProfileRow[], (qualifications || []) as QualificationRow[], [...bestByPlayer.values()], (raceAttempts || []) as RaceAttemptRow[]);
}

async function listRooms(admin: any) {
  const now = new Date().toISOString();
  const { data: rooms, error } = await admin.from("racing_rooms")
    .select("id,room_code,host_player_id,grade,max_players,status,grid_mode,started_at,created_at,expires_at")
    .eq("status", "waiting").gt("expires_at", now).order("created_at", { ascending: false }).limit(12);
  if (error) throw new Error("room_list_failed");
  if (!rooms?.length) return [];
  const ids = rooms.map((room: RoomRow) => room.id);
  const { data: members, error: memberError } = await admin.from("racing_room_players")
    .select("room_id,player_id,is_ready,joined_at").in("room_id", ids).order("joined_at", { ascending: true });
  if (memberError) throw new Error("member_list_failed");
  const playerIds = [...new Set((members || []).map((member: MemberRow) => member.player_id))];
  const { data: profiles, error: profileError } = playerIds.length
    ? await admin.from("game_profiles").select("id,display_name,avatar_key,avatar_config").in("id", playerIds)
    : { data: [] as ProfileRow[], error: null };
  if (profileError) throw new Error("profile_list_failed");
  return rooms.map((room: RoomRow) => roomView(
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
  if (action === "create") await cleanupExpiredRooms(admin);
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
    const gridMode = String(body.gridMode ?? "qualification");
    if (![3, 4, 5, 6].includes(grade)) return reply({ error: "Kelas room tidak valid." }, 400);
    if (!["qualification", "solo_best", "random"].includes(gridMode)) return reply({ error: "Mode starting grid tidak valid." }, 400);

    for (let attempt = 0; attempt < 5; attempt++) {
      const { data: roomId, error } = await admin.rpc("create_racing_room", {
        p_room_code: makeRoomCode(), p_host_player_id: userId, p_grade: grade,
      });
      if (error) {
        if (error.message?.includes("already_in_room")) {
          return reply({ error: "Keluar dari room sebelumnya sebelum membuat room baru." }, 409);
        }
        return reply({ error: "Room belum dapat dibuat. Coba lagi." }, 500);
      }
      if (!roomId) continue;
      const { error: modeError } = await admin.from("racing_rooms").update({ grid_mode: gridMode }).eq("id", roomId);
      if (modeError) return reply({ error: "Mode starting grid belum dapat disimpan." }, 500);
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
      .select("id").eq("room_code", code).eq("status", "waiting")
      .gt("expires_at", new Date().toISOString()).maybeSingle();
    if (error) return reply({ error: "Room belum dapat diperiksa. Coba lagi." }, 500);
    if (!room) return reply({ error: "Room tidak ditemukan atau sudah ditutup." }, 404);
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

  if (["get", "ready", "grid_mode", "leave"].includes(String(action))) {
    const roomId = typeof body.roomId === "string" ? body.roomId : "";
    if (!/^[0-9a-f-]{36}$/i.test(roomId)) return reply({ error: "Room tidak valid." }, 400);
    const room = await getRoom(admin, roomId);
    if (!room || !room.players.some((member) => member.playerId === userId)) {
      return reply({ error: "Kamu bukan anggota room ini." }, 403);
    }
    if (action === "get") return reply({ room });

    if (action === "grid_mode") {
      if (room.status !== "waiting") return reply({ error: "Mode hanya dapat diubah sebelum balapan dimulai." }, 409);
      if (room.hostPlayerId !== userId) return reply({ error: "Hanya host yang dapat mengubah mode starting grid." }, 403);
      const gridMode = String(body.gridMode ?? "");
      if (!["qualification", "solo_best", "random"].includes(gridMode)) return reply({ error: "Mode starting grid tidak valid." }, 400);
      const { data: modeChanged, error: modeError } = await admin.rpc("set_racing_room_grid_mode", {
        p_room_id: roomId, p_host_player_id: userId, p_grid_mode: gridMode,
      });
      if (modeError || !modeChanged) return reply({ error: "Mode starting grid belum dapat disimpan. Pastikan room masih menunggu." }, 409);
      return reply({ room: await getRoom(admin, roomId) });
    }

    if (action === "ready") {
      if (room.status !== "waiting") return reply({ error: "Room sudah tidak dalam status menunggu." }, 409);
      if (typeof body.isReady !== "boolean") return reply({ error: "Status siap tidak valid." }, 400);
      const myMember = room.players.find((member: { playerId: string }) => member.playerId === userId);
      if (body.isReady && room.gridMode === "qualification" && myMember?.qualificationStatus !== "qualified") {
        return reply({ error: "Selesaikan kualifikasi room sampai finish sebelum menyatakan siap." }, 409);
      }
      const { data, error } = await admin.from("racing_room_players")
        .update({ is_ready: body.isReady })
        .eq("room_id", roomId).eq("player_id", userId)
        .select("player_id").maybeSingle();
      if (error) return reply({ error: "Status siap belum dapat disimpan." }, 500);
      if (!data) return reply({ error: "Keanggotaan room sudah berubah. Muat ulang room." }, 409);
      return reply({ room: await getRoom(admin, roomId) });
    }

    const { data: leaveResult, error: leaveError } = await admin.rpc("leave_racing_room", {
      p_room_id: roomId, p_player_id: userId,
    });
    if (leaveError) return reply({ error: "Belum dapat keluar dari room." }, 500);
    if (!["left", "room_deleted"].includes(String(leaveResult))) {
      return reply({ error: "Keanggotaan room sudah berubah. Muat ulang daftar room." }, 409);
    }
    return reply({ left: true });
  }

  return reply({ error: "Aksi lobby tidak dikenal." }, 400);
  } catch {
    return reply({ error: "Data room belum dapat dimuat. Coba lagi." }, 500);
  }
});
