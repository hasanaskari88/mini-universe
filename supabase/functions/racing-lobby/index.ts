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
};
type MemberRow = { room_id: string; player_id: string; is_ready: boolean; joined_at: string };
type ProfileRow = { id: string; display_name: string; avatar_key: string };

function roomView(room: RoomRow, members: MemberRow[], profiles: ProfileRow[]) {
  const byId = new Map(profiles.map((profile) => [profile.id, profile]));
  return {
    id: room.id,
    roomCode: room.room_code,
    hostPlayerId: room.host_player_id,
    grade: room.grade,
    maxPlayers: room.max_players,
    status: room.status,
    createdAt: room.created_at,
    expiresAt: room.expires_at,
    players: members.map((member) => {
      const profile = byId.get(member.player_id);
      return {
        playerId: member.player_id,
        displayName: profile?.display_name || "Pemain",
        avatarKey: profile?.avatar_key || "explorer-01",
        isReady: member.is_ready,
        isHost: member.player_id === room.host_player_id,
      };
    }),
  };
}

async function getRoom(admin: ReturnType<typeof createClient>, roomId: string) {
  const { data: room, error } = await admin.from("racing_rooms")
    .select("id,room_code,host_player_id,grade,max_players,status,created_at,expires_at")
    .eq("id", roomId).maybeSingle();
  if (error || !room) return null;
  const { data: members, error: memberError } = await admin.from("racing_room_players")
    .select("room_id,player_id,is_ready,joined_at").eq("room_id", roomId).order("joined_at", { ascending: true });
  if (memberError) return null;
  const ids = (members || []).map((member) => member.player_id);
  const { data: profiles } = ids.length
    ? await admin.from("game_profiles").select("id,display_name,avatar_key").in("id", ids)
    : { data: [] as ProfileRow[] };
  return roomView(room as RoomRow, (members || []) as MemberRow[], (profiles || []) as ProfileRow[]);
}

async function listRooms(admin: ReturnType<typeof createClient>) {
  const now = new Date().toISOString();
  const { data: rooms, error } = await admin.from("racing_rooms")
    .select("id,room_code,host_player_id,grade,max_players,status,created_at,expires_at")
    .eq("status", "waiting").gt("expires_at", now).order("created_at", { ascending: false }).limit(12);
  if (error || !rooms?.length) return [];
  const ids = rooms.map((room) => room.id);
  const { data: members } = await admin.from("racing_room_players")
    .select("room_id,player_id,is_ready,joined_at").in("room_id", ids).order("joined_at", { ascending: true });
  const playerIds = [...new Set((members || []).map((member) => member.player_id))];
  const { data: profiles } = playerIds.length
    ? await admin.from("game_profiles").select("id,display_name,avatar_key").in("id", playerIds)
    : { data: [] as ProfileRow[] };
  return rooms.map((room) => roomView(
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

  if (action === "list") return reply({ rooms: await listRooms(admin) });

  if (action === "current") {
    const { data: membership } = await admin.from("racing_room_players")
      .select("room_id").eq("player_id", userId).limit(1).maybeSingle();
    if (!membership) return reply({ room: null });
    const room = await getRoom(admin, membership.room_id);
    return reply({ room });
  }

  if (action === "create") {
    await admin.from("racing_rooms").delete().eq("status", "waiting").lt("expires_at", new Date().toISOString());
    const { data: existing } = await admin.from("racing_room_players")
      .select("room_id").eq("player_id", userId).limit(1).maybeSingle();
    if (existing) return reply({ error: "Keluar dari room sebelumnya sebelum membuat room baru." }, 409);

    const grade = Number(body.grade ?? 3);
    if (![3, 4, 5, 6].includes(grade)) return reply({ error: "Kelas room tidak valid." }, 400);

    for (let attempt = 0; attempt < 5; attempt++) {
      const { data: room, error } = await admin.from("racing_rooms").insert({
        room_code: makeRoomCode(), host_player_id: userId, grade, max_players: 8,
      }).select("id").single();
      if (error) {
        if (error.code === "23505") continue;
        return reply({ error: "Room belum dapat dibuat. Coba lagi." }, 500);
      }
      const { data: joined, error: joinError } = await admin.rpc("join_racing_room", {
        p_room_id: room.id, p_player_id: userId,
      });
      if (joinError || !["joined", "already_joined"].includes(String(joined))) {
        await admin.from("racing_rooms").delete().eq("id", room.id);
        return reply({ error: "Room berhasil disiapkan, tetapi pemain belum dapat dimasukkan." }, 500);
      }
      return reply({ room: await getRoom(admin, room.id) });
    }
    return reply({ error: "Kode room sedang padat. Coba buat room sekali lagi." }, 503);
  }

  if (action === "join") {
    const code = typeof body.roomCode === "string" ? body.roomCode.trim().toUpperCase() : "";
    if (!/^[A-HJ-NP-Z2-9]{6}$/.test(code)) return reply({ error: "Masukkan kode room 6 karakter." }, 400);
    const { data: room, error } = await admin.from("racing_rooms")
      .select("id").eq("room_code", code).eq("status", "waiting")
      .gt("expires_at", new Date().toISOString()).maybeSingle();
    if (error || !room) return reply({ error: "Room tidak ditemukan atau sudah ditutup." }, 404);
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

  if (action === "get" || action === "ready" || action === "leave") {
    const roomId = typeof body.roomId === "string" ? body.roomId : "";
    if (!/^[0-9a-f-]{36}$/i.test(roomId)) return reply({ error: "Room tidak valid." }, 400);
    const room = await getRoom(admin, roomId);
    if (!room || !room.players.some((member) => member.playerId === userId)) {
      return reply({ error: "Kamu bukan anggota room ini." }, 403);
    }
    if (action === "get") return reply({ room });

    if (action === "ready") {
      if (room.status !== "waiting") return reply({ error: "Room sudah tidak dalam status menunggu." }, 409);
      const isReady = Boolean(body.isReady);
      const { error } = await admin.from("racing_room_players")
        .update({ is_ready: isReady }).eq("room_id", roomId).eq("player_id", userId);
      if (error) return reply({ error: "Status siap belum dapat disimpan." }, 500);
      return reply({ room: await getRoom(admin, roomId) });
    }

    const { error: leaveError } = await admin.from("racing_room_players")
      .delete().eq("room_id", roomId).eq("player_id", userId);
    if (leaveError) return reply({ error: "Belum dapat keluar dari room." }, 500);
    if (room.hostPlayerId === userId) {
      const { data: nextMembers } = await admin.from("racing_room_players")
        .select("player_id").eq("room_id", roomId).order("joined_at", { ascending: true }).limit(1);
      if (nextMembers?.length) {
        await admin.from("racing_rooms").update({ host_player_id: nextMembers[0].player_id, updated_at: new Date().toISOString() }).eq("id", roomId);
      } else {
        await admin.from("racing_rooms").delete().eq("id", roomId);
      }
    }
    return reply({ left: true });
  }

  return reply({ error: "Aksi lobby tidak dikenal." }, 400);
});
