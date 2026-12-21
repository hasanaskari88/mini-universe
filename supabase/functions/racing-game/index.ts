import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

type StoredQuestion = { prompt: string; answer: number; choices: number[]; hint: string };
const TOTAL = 8;

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function makeQuestion(): StoredQuestion {
  const a = 1 + Math.floor(Math.random() * 10);
  const b = 1 + Math.floor(Math.random() * 10);
  const divide = Math.random() > 0.5;
  const answer = divide ? a : a * b;
  const prompt = divide ? `${a * b} ÷ ${b} = ?` : `${a} × ${b} = ?`;
  const pool = shuffled(Array.from({ length: 100 }, (_, i) => i + 1).filter((n) => n !== answer));
  const choices = shuffled([answer, ...pool.slice(0, 3)]);
  const hint = divide ? `${a * b} dibagi ${b} sama dengan ${a}.` : `${a} dikali ${b} sama dengan ${answer}.`;
  return { prompt, answer, choices, hint };
}
function publicQuestion(q: StoredQuestion, round: number) {
  return { prompt: q.prompt, choices: q.choices, round, total: TOTAL };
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

  const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: profile, error: profileError } = await admin
    .from("game_profiles").select("role").eq("id", userData.user.id).maybeSingle();
  if (profileError || !profile || !["player", "admin"].includes(profile.role)) return reply({ error: "Akun ini belum memiliki izin bermain." }, 403);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply({ error: "Permintaan tidak valid." }, 400); }

  if (body.action === "start") {
    const question = makeQuestion();
    const { data: attempt, error } = await admin.from("racing_attempts").insert({
      player_id: userData.user.id, question, current_round: 1, correct_count: 0, boost: 0,
    }).select("id").single();
    if (error || !attempt) return reply({ error: "Belum dapat memulai balapan. Coba lagi." }, 500);
    return reply({ attemptId: attempt.id, question: publicQuestion(question, 1) });
  }

  if (body.action === "answer") {
    const attemptId = typeof body.attemptId === "string" ? body.attemptId : "";
    const choice = Number(body.choice);
    const expectedRound = Number(body.round);
    if (!/^[0-9a-f-]{36}$/i.test(attemptId) || !Number.isInteger(choice) || !Number.isInteger(expectedRound)) {
      return reply({ error: "Jawaban tidak valid." }, 400);
    }
    const { data: attempt, error } = await admin.from("racing_attempts")
      .select("id,player_id,current_round,correct_count,boost,question,status,updated_at")
      .eq("id", attemptId).eq("player_id", userData.user.id).maybeSingle();
    if (error || !attempt || attempt.status !== "active") return reply({ error: "Balapan tidak ditemukan atau sudah selesai." }, 404);
    if (attempt.current_round !== expectedRound) return reply({ error: "Jawaban ronde ini sudah dikirim. Lanjutkan ke soal berikutnya." }, 409);

    const q = attempt.question as StoredQuestion;
    if (!Array.isArray(q.choices) || !q.choices.includes(choice)) return reply({ error: "Pilihan jawaban tidak tersedia pada soal ini." }, 400);
    const right = choice === q.answer;
    const elapsed = Math.max(0, (Date.now() - new Date(attempt.updated_at).getTime()) / 1000);
    const gain = right ? Math.max(8, Math.round(24 - Math.min(elapsed, 8) * 2)) : 0;
    const correctCount = attempt.correct_count + (right ? 1 : 0);
    const boost = Math.min(100, attempt.boost + gain);
    const finished = attempt.current_round >= TOTAL;

    const nextQuestion = finished ? null : makeQuestion();
    const update = finished
      ? { correct_count: correctCount, boost, status: "completed", completed_at: new Date().toISOString(), updated_at: new Date().toISOString() }
      : { current_round: attempt.current_round + 1, correct_count: correctCount, boost, question: nextQuestion, updated_at: new Date().toISOString() };

    const { data: changed, error: updateError } = await admin.from("racing_attempts").update(update)
      .eq("id", attempt.id).eq("player_id", userData.user.id)
      .eq("current_round", expectedRound).eq("status", "active").select("id").maybeSingle();
    if (updateError || !changed) return reply({ error: "Jawaban sudah diproses atau balapan berubah. Muat ulang permainan." }, 409);

    let points: number | null = null;
    if (finished) {
      points = correctCount * 10 + Math.floor(boost / 10);
      if (points > 0) {
        const { error: rewardError } = await admin.from("player_point_events").upsert({
          player_id: userData.user.id,
          points_delta: points,
          activity_type: "grisan_racing",
          reason: `Grisan Racing: ${correctCount}/${TOTAL} jawaban benar`,
          reference_key: `racing:${attempt.id}`,
        }, { onConflict: "reference_key", ignoreDuplicates: true });
        if (rewardError) return reply({ error: "Hasil tersimpan, tetapi pencatatan poin tertunda. Hubungi pengelola." }, 500);
      }
    }

    return reply({
      correct: right, gain, correctCount, boost, finished, points,
      hint: q.hint,
      nextQuestion: finished || !nextQuestion ? null : publicQuestion(nextQuestion, attempt.current_round + 1),
    });
  }

  return reply({ error: "Aksi tidak dikenal." }, 400);
});
