import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function safeNextPath(value: string | null, origin: string) {
  if (!value || !value.startsWith("/")) return "/profile";
  try {
    const target = new URL(value, origin);
    if (target.origin !== origin) return "/profile";
    return target.pathname + target.search + target.hash;
  } catch {
    return "/profile";
  }
}

function isTkaIdentity(user: {
  app_metadata?: { provider?: unknown; providers?: unknown };
  identities?: Array<{ provider?: string }> | null;
}) {
  const provider = user.app_metadata?.provider;
  const providers = user.app_metadata?.providers;
  const identities = user.identities ?? [];
  return provider === "custom:tka" ||
    (Array.isArray(providers) && providers.includes("custom:tka")) ||
    identities.some((identity) => identity.provider === "custom:tka");
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const destination = safeNextPath(requestUrl.searchParams.get("next"), requestUrl.origin);
  const loginError = () => NextResponse.redirect(new URL("/login?error=oauth", requestUrl.origin));
  const code = requestUrl.searchParams.get("code");

  if (!code) return loginError();

  const supabase = await createClient();
  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
  if (exchangeError) return loginError();

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) return loginError();

  if (isTkaIdentity(userData.user)) {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError || !sessionData.session?.access_token) return loginError();

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!supabaseUrl || !publishableKey) return loginError();

    try {
      const response = await fetch(supabaseUrl + "/functions/v1/admin-player-management", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + sessionData.session.access_token,
          apikey: publishableKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "provision-tka-player" }),
        cache: "no-store",
      });
      const result = await response.json().catch(() => null) as { ok?: boolean } | null;
      if (!response.ok || !result?.ok) {
        return NextResponse.redirect(new URL("/login?error=provision", requestUrl.origin));
      }
    } catch {
      return NextResponse.redirect(new URL("/login?error=provision", requestUrl.origin));
    }
  }

  return NextResponse.redirect(new URL(destination, requestUrl.origin));
}
