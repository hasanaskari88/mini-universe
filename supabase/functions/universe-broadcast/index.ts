import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { normalizeMessageText } from "../_shared/message-validation.js";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const sendWindows = new Map<string, number[]>();
function takeSendSlot(userId: string) {
  const now = Date.now();
  const recent = (sendWindows.get(userId) || []).filter((time) => now - time < 60000);
  if (recent.length >= 4 || (recent.length > 0 && now - recent[recent.length - 1] < 5000)) return false;
  recent.push(now);
  sendWindows.set(userId, recent);
  return true;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Metode tidak diizinkan." }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\\s+/i, "").trim();
  if (!url || !anon || !service || !token) return reply({ error: "Sesi atau konfigurasi layanan belum tersedia." }, 401);

  const auth = createClient(url, anon, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: userData, error: userError } = await auth.auth.getUser(token);
  if (userError || !userData.user) return reply({ error: "Sesi login tidak valid." }, 401);

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: profile, error: profileError } = await admin.from("game_profiles")
    .select("role,display_name").eq("id", userData.user.id).maybeSingle();
  if (profileError || profile?.role !== "admin") return reply({ error: "Hanya administrator yang dapat mengirim broadcast Universe." }, 403);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply({ error: "Permintaan tidak valid." }, 400); }
  const validation = normalizeMessageText(body.text, 160);
  if (!validation.ok) {
    const message = validation.reason === "too_long" ? "Pengumuman maksimal 160 karakter."
      : validation.reason === "link" ? "Tautan tidak diperbolehkan dalam broadcast."
      : "Pengumuman harus diisi.";
    return reply({ error: message }, 400);
  }
  if (!takeSendSlot(userData.user.id)) return reply({ error: "Tunggu sebentar sebelum mengirim pengumuman berikutnya." }, 429);

  const message = {
    id: crypto.randomUUID(),
    senderId: userData.user.id,
    displayName: String(profile.display_name || "Administrator").slice(0, 40),
    text: validation.text,
    createdAt: new Date().toISOString(),
  };
  // Private Broadcast is ephemeral; no database persistence or message history is enabled.
  const channel = admin.channel("universe:announcements", {
    config: { private: true, broadcast: { self: false } },
  });
  let result: string;
  try {
    result = await channel.send({ type: "broadcast", event: "announcement", payload: message });
  } catch {
    await admin.removeChannel(channel);
    return reply({ error: "Broadcast belum terkirim. Coba lagi." }, 503);
  }
  await admin.removeChannel(channel);
  if (result !== "ok") return reply({ error: "Broadcast belum terkirim. Coba lagi." }, 503);
  return reply({ sent: true, message });
});
