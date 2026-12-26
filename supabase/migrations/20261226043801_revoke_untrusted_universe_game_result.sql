-- Hub Game results now use server-owned universe_game_sessions.
-- The legacy RPC trusted client-supplied points and must not remain callable.
revoke all on function public.record_universe_game_result(
  text, uuid, integer, integer, integer, integer
) from public, anon, authenticated, service_role;
