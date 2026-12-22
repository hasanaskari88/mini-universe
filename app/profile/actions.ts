"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const allowedAvatars = ["explorer-01", "comet-02", "leaf-03", "star-04"] as const;
const allowed = {skinColor:["#f5c49e","#e8ae83","#c9875d","#75452f"],hairStyle:["short","curly","long","spiky"],hairColor:["#49352e","#211b25","#b87942","#d9d4ca","#315b48","#40365f"],eyeColor:["#3b5273","#2f795e","#553b86"],shirtColor:["#ff875f","#4f9cff","#39bd83","#a27aff","#f05f9b","#ffd45c"],pantsColor:["#344b70","#4c5d7d","#684b83","#34745f"],shoeColor:["#f7f8ff","#ffd45c","#ff875f","#344b70"],accessory:["none","cap","comet","leaf","star"]} as const;

export async function updatePlayerProfile(formData: FormData) {
  const displayName = formData.get("displayName");
  const avatarKey = formData.get("avatarKey");
  const avatarConfig = Object.fromEntries(Object.keys(allowed).map((key) => [key, formData.get(key)])) as Record<string,string>;
  if (typeof displayName !== "string" || typeof avatarKey !== "string") redirect("/profile?error=invalid");
  const cleanName = displayName.trim();
  if (cleanName.length < 1 || cleanName.length > 40 || !allowedAvatars.includes(avatarKey as (typeof allowedAvatars)[number]) || Object.entries(allowed).some(([key,values]) => !values.includes(avatarConfig[key] as never))) {
    redirect("/profile?error=invalid");
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (typeof userId !== "string") redirect("/login");

  const { error } = await supabase.from("game_profiles").update({
    display_name: cleanName,
    avatar_key: avatarKey,
    avatar_config: avatarConfig,
    updated_at: new Date().toISOString(),
  }).eq("id", userId);

  if (error) redirect("/profile?error=save");
  revalidatePath("/profile");
  redirect("/profile?saved=1");
}
