import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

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

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: me, error: meError } = await admin.from("game_profiles")
    .select("id,role,class_id").eq("id", userData.user.id).maybeSingle();
  if (meError || !me || !["player", "admin"].includes(me.role)) return reply({ error: "Peringkat hanya tersedia untuk akun pemain dan admin." }, 403);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply({ error: "Permintaan tidak valid." }, 400); }
  const scope = body.scope === "class" || body.scope === "school" ? body.scope : "global";

  const [{ data: profiles, error: profilesError }, { data: classes, error: classesError }] = await Promise.all([
    admin.from("game_profiles").select("id,display_name,class_id,role").in("role", ["player", "admin"]).limit(1000),
    admin.from("game_classes").select("id,name,school_name").limit(1000),
  ]);
  if (profilesError || classesError) return reply({ error: "Data peringkat belum dapat dimuat." }, 500);

  const events: { player_id: string; points_delta: number }[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await admin.from("player_point_events")
      .select("id,player_id,points_delta").order("id", { ascending: true }).range(from, from + 999);
    if (error) return reply({ error: "Riwayat poin belum dapat dimuat." }, 500);
    events.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }

  const classById = new Map((classes ?? []).map((item) => [item.id, item]));
  const totals = new Map<string, number>();
  for (const event of events) totals.set(event.player_id, (totals.get(event.player_id) ?? 0) + event.points_delta);

  const myClass = me.class_id ? classById.get(me.class_id) : undefined;
  let filtered = profiles ?? [];
  let message = "";
  if (scope === "class") {
    if (!me.class_id || !myClass) {
      filtered = [];
      message = "Akunmu belum ditempatkan di kelas oleh pengelola.";
    } else {
      filtered = filtered.filter((player) => player.class_id === me.class_id);
    }
  } else if (scope === "school") {
    if (!myClass) {
      filtered = [];
      message = "Kelas dan sekolah akunmu belum diatur oleh pengelola.";
    } else {
      filtered = filtered.filter((player) => {
        const cls = player.class_id ? classById.get(player.class_id) : undefined;
        return cls?.school_name === myClass.school_name;
      });
    }
  }

  const allRanked = filtered.map((player) => {
    const cls = player.class_id ? classById.get(player.class_id) : undefined;
    return {
      id: player.id,
      displayName: player.display_name,
      className: cls?.name ?? "Belum ada kelas",
      schoolName: cls?.school_name ?? "—",
      points: totals.get(player.id) ?? 0,
    };
  }).sort((a, b) => b.points - a.points || a.displayName.localeCompare(b.displayName, "id"))
    ;
  const myIndex = allRanked.findIndex((item) => item.id === me.id);
  const ranked = allRanked.slice(0, 100);
  const entries = ranked.map(({ id, ...item }, index) => ({ rank: index + 1, ...item }));
  return reply({
    scope,
    scopeLabel: scope === "global" ? "Global" : scope === "class" ? (myClass?.name ?? "Kelas") : (myClass?.school_name ?? "Sekolah"),
    entries,
    myRank: myIndex >= 0 ? myIndex + 1 : null,
    myPoints: totals.get(me.id) ?? 0,
    totalPlayers: filtered.length,
    message,
  });
});
