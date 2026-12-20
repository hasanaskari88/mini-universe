"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const allowedAvatars = ["explorer-01", "comet-02", "leaf-03", "star-04"] as const;

export async function updatePlayerProfile(formData: FormData) {
  const displayName = formData.get("displayName");
  const avatarKey = formData.get("avatarKey");
  if (typeof displayName !== "string" || typeof avatarKey !== "string") redirect("/profile?error=invalid");
  const cleanName = displayName.trim();
  if (cleanName.length < 1 || cleanName.length > 40 || !allowedAvatars.includes(avatarKey as (typeof allowedAvatars)[number])) {
    redirect("/profile?error=invalid");
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (typeof userId !== "string") redirect("/login");

  const { error } = await supabase.from("game_profiles").update({
    display_name: cleanName,
    avatar_key: avatarKey,
    updated_at: new Date().toISOString(),
  }).eq("id", userId);

  if (error) redirect("/profile?error=save");
  revalidatePath("/profile");
  redirect("/profile?saved=1");
}
