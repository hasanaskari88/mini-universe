-- The anonymous role must not have table-level privileges on player profiles.
revoke all on public.game_profiles from anon;
