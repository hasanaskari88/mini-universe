import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { checkTkaMissionAnswer, normalizeTkaMissionQuestion, selectTkaMissionQuestionPack, toPublicTkaMissionQuestion } from "./misi-pulau-tka.mjs";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

type GameQuestion = {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Metode tidak diizinkan." }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const anon = Deno.env.get("SUPABASE_ANON_KEY");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const authHeader = req.headers.get("Authorization");
  if (!url || !anon || !service || !authHeader) {
    return reply({ error: "Konfigurasi layanan belum lengkap." }, 500);
  }

  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) return reply({ error: "Silakan masuk terlebih dahulu." }, 401);

  const auth = createClient(url, anon, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await auth.auth.getUser(token);
  if (userError || !userData.user) {
    return reply({ error: "Sesi login tidak valid. Silakan masuk kembali." }, 401);
  }

  const admin = createClient(url, service, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: profile, error: profileError } = await admin
    .from("game_profiles")
    .select("id,role")
    .eq("id", userData.user.id)
    .maybeSingle();
  if (profileError || !profile || !["player", "admin"].includes(profile.role)) {
    return reply({ error: "Akun ini belum dapat memainkan game Universe." }, 403);
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return reply({ error: "Data permintaan tidak valid." }, 400);
  }
  const action = typeof body.action === "string" ? body.action : "";

  if (action === "catalog") {
    const { data, error } = await admin
      .from("universe_games")
      .select("slug,title,description,launch_path,icon,sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("title", { ascending: true });
    if (error) return reply({ error: "Katalog game belum dapat dimuat." }, 500);
    return reply({ games: data ?? [] });
  }

  if (action === "misi-pulau-question-pack") {
    const runId = typeof body.runId === "string" ? body.runId.trim() : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(runId)) {
      return reply({ error: "Identitas petualangan tidak valid." }, 400);
    }
    const { data: assignment, error: assignmentError } = await admin
      .from("universe_game_question_assignments")
      .select("package_id")
      .eq("game_id", "misi-pulau")
      .maybeSingle();
    if (assignmentError) return reply({ error: "Pengaturan paket Misi Pulau belum dapat dibaca." }, 500);
    if (!assignment) return reply({ mode: "builtin", questions: [] });
    const { data: questionPackage, error: packageError } = await admin
      .from("universe_question_packages")
      .select("id,title")
      .eq("id", assignment.package_id)
      .eq("source_key", "tka-platform")
      .eq("is_active", true)
      .maybeSingle();
    if (packageError || !questionPackage) return reply({ error: "Paket soal Misi Pulau tidak tersedia. Periksa pengaturan paket di halaman admin." }, 409);
    const { data: rows, error: questionError } = await admin
      .from("universe_questions")
      .select("payload")
      .eq("package_id", questionPackage.id)
      .eq("is_active", true)
      .eq("question_type", "multiple_choice")
      .order("sort_order", { ascending: true })
      .range(0, 4999);
    if (questionError) return reply({ error: "Soal pilihan ganda dari paket belum dapat dimuat." }, 500);
    const selected = selectTkaMissionQuestionPack((rows ?? []).map((row) => row.payload), runId, 20);
    if (!selected.length) {
      return reply({
        mode: "builtin",
        questions: [],
        notice: "Paket ini belum memiliki soal pilihan ganda yang cocok. Misi Pulau memakai soal bawaan.",
      });
    }
    return reply({
      mode: "tka",
      packageId: questionPackage.id,
      packageTitle: questionPackage.title,
      questions: selected.map(toPublicTkaMissionQuestion),
    });
  }

  if (action === "misi-pulau-answer") {
    const packageId = typeof body.packageId === "string" ? body.packageId : "";
    const questionId = typeof body.questionId === "string" ? body.questionId : "";
    const selectedIndex = Number(body.selectedIndex);
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuid.test(packageId) || !uuid.test(questionId) || !Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex > 5) {
      return reply({ error: "Pilihan jawaban tidak valid." }, 400);
    }
    const [{ data: assignment, error: assignmentError }, { data: questionPackage, error: packageError }] = await Promise.all([
      admin.from("universe_game_question_assignments").select("package_id").eq("game_id", "misi-pulau").maybeSingle(),
      admin.from("universe_question_packages").select("id").eq("id", packageId).eq("source_key", "tka-platform").eq("is_active", true).maybeSingle(),
    ]);
    if (assignmentError || packageError) return reply({ error: "Paket soal belum dapat diverifikasi." }, 500);
    if (!assignment || assignment.package_id !== packageId || !questionPackage) {
      return reply({ error: "Paket soal petualangan sudah berubah. Muat ulang Misi Pulau untuk melanjutkan." }, 409);
    }
    const { data: row, error: questionError } = await admin
      .from("universe_questions")
      .select("payload")
      .eq("package_id", packageId)
      .eq("source_question_id", questionId)
      .eq("question_type", "multiple_choice")
      .eq("is_active", true)
      .maybeSingle();
    if (questionError) return reply({ error: "Soal belum dapat diverifikasi." }, 500);
    if (!row) return reply({ error: "Soal tidak ditemukan pada paket aktif." }, 404);
    const question = normalizeTkaMissionQuestion(row.payload);
    if (!question) return reply({ error: "Format soal pilihan ganda belum didukung." }, 422);
    const result = checkTkaMissionAnswer(question, selectedIndex);
    if (!result.ok) return reply({ error: "Pilihan jawaban tidak tersedia." }, 400);
    return reply({ isCorrect: result.isCorrect });
  }

  if (action === "start") {
    const slug = typeof body.slug === "string" ? body.slug.trim() : "";
    if (slug === "misi-pulau") return reply({ error: "Misi Pulau dimainkan melalui room bersama di Lounge." }, 409);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      return reply({ error: "Identitas game tidak valid." }, 400);
    }
    const [{ data: game, error: gameError }, { data: season, error: seasonError }] =
      await Promise.all([
        admin.from("universe_games")
          .select("id,slug,title,description,launch_path,icon,points_per_correct,question_pack")
          .eq("slug", slug).eq("is_active", true).maybeSingle(),
        admin.from("universe_seasons")
          .select("id,name").eq("status", "active").maybeSingle(),
      ]);
    if (gameError || !game) return reply({ error: "Game tidak tersedia." }, 404);
    if (seasonError || !season) return reply({ error: "Season aktif belum tersedia." }, 503);

    const pack = game.question_pack as GameQuestion[];
    if (!Array.isArray(pack) || pack.length < 1 || pack.length > 20 ||
        pack.some((q) => !q || typeof q.prompt !== "string" ||
          !Array.isArray(q.options) || q.options.length < 2 || q.options.length > 6 ||
          !Number.isInteger(q.answerIndex) || q.answerIndex < 0 ||
          q.answerIndex >= q.options.length || typeof q.explanation !== "string")) {
      return reply({ error: "Bank soal game belum valid." }, 503);
    }

    const expiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    const { data: session, error: sessionError } = await admin
      .from("universe_game_sessions")
      .insert({
        game_id: game.id,
        game_slug: game.slug,
        game_title: game.title,
        player_id: userData.user.id,
        season_id: season.id,
        question_snapshot: pack,
        points_per_correct: game.points_per_correct,
        total_questions: pack.length,
        expires_at: expiresAt,
      })
      .select("id,expires_at")
      .single();
    if (sessionError || !session) {
      return reply({ error: "Sesi game belum dapat dimulai. Coba lagi." }, 500);
    }

    return reply({
      sessionId: session.id,
      expiresAt: session.expires_at,
      season: season.name,
      game: { slug: game.slug, title: game.title },
      questions: pack.map((q) => ({ prompt: q.prompt, options: q.options })),
    });
  }

  if (action === "check") {
    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
    const questionIndex = Number(body.questionIndex);
    const selectedIndex = Number(body.selectedIndex);
    if (!/^[0-9a-f-]{36}$/i.test(sessionId) ||
        !Number.isInteger(questionIndex) || !Number.isInteger(selectedIndex)) {
      return reply({ error: "Jawaban tidak valid." }, 400);
    }
    const { data: session, error } = await admin
      .from("universe_game_sessions")
      .select("question_snapshot,status,expires_at")
      .eq("id", sessionId)
      .eq("player_id", userData.user.id)
      .maybeSingle();
    if (error || !session) return reply({ error: "Sesi game tidak ditemukan." }, 404);
    if (session.status !== "active" || Date.parse(session.expires_at) <= Date.now()) {
      return reply({ error: "Sesi game sudah berakhir." }, 409);
    }
    const questions = session.question_snapshot as GameQuestion[];
    const question = questions[questionIndex];
    if (!question || selectedIndex < 0 || selectedIndex >= question.options.length) {
      return reply({ error: "Pilihan jawaban tidak tersedia." }, 400);
    }
    return reply({
      isCorrect: selectedIndex === question.answerIndex,
      correctOption: question.options[question.answerIndex],
      explanation: question.explanation,
    });
  }

  if (action === "complete") {
    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
    const answers = body.answers;
    if (!/^[0-9a-f-]{36}$/i.test(sessionId) || !Array.isArray(answers) ||
        answers.length < 1 || answers.length > 20 ||
        answers.some((value) => !Number.isInteger(value))) {
      return reply({ error: "Ringkasan jawaban tidak valid." }, 400);
    }
    const { data, error } = await admin.rpc("complete_universe_game_session", {
      p_session_id: sessionId,
      p_player_id: userData.user.id,
      p_answers: answers,
      p_completed_at: new Date().toISOString(),
    });
    if (error) {
      const message = error.message ?? "";
      if (message.includes("game_session_not_found")) {
        return reply({ error: "Sesi game tidak ditemukan." }, 404);
      }
      if (message.includes("game_session_not_active")) {
        return reply({ error: "Sesi game sudah berakhir." }, 409);
      }
      if (message.includes("invalid_game")) {
        return reply({ error: "Jawaban belum lengkap atau tidak valid." }, 400);
      }
      return reply({ error: "Hasil game belum dapat disimpan." }, 500);
    }
    return reply({ result: data });
  }

  return reply({ error: "Aksi game tidak dikenal." }, 400);
});
