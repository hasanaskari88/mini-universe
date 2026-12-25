"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function TkaLoginButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startTkaLogin() {
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const callback = new URL("/auth/callback", window.location.origin);
      callback.searchParams.set("next", "/profile");
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: "custom:tka",
        options: {
          redirectTo: callback.toString(),
          scopes: "openid profile",
        },
      });

      if (authError) {
        setError("Login TKA belum diaktifkan. Gunakan login Grisan sementara.");
        setLoading(false);
      }
    } catch {
      setError("Layanan login TKA belum tersedia. Silakan gunakan login Grisan sementara.");
      setLoading(false);
    }
  }

  return (
    <div className="mt-5">
      <div className="mb-4 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        <span>ATAU</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      {error ? <p className="auth-error mb-3" role="alert">{error}</p> : null}
      <button className="auth-submit" type="button" onClick={() => void startTkaLogin()} disabled={loading}>
        {loading ? "Menghubungkan akun TKA..." : "Masuk dengan akun TKA"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">Gunakan akun TKA yang sama. Password TKA tidak dibagikan ke Grisan.</p>
    </div>
  );
}
