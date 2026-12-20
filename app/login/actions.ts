"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { normalizePlayerCode, playerAuthEmail } from "@/lib/auth/player-login";

export async function loginPlayer(formData: FormData) {
  const playerCode = normalizePlayerCode(formData.get("playerCode"));
  const password = formData.get("password");

  if (!playerCode || typeof password !== "string" || password.length < 1) {
    redirect("/login?error=invalid");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: playerAuthEmail(playerCode),
    password,
  });

  if (error) {
    // Use one generic message so the page does not reveal whether a code exists.
    redirect("/login?error=credentials");
  }

  redirect("/profile");
}

export async function logoutPlayer() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
