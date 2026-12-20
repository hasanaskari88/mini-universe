-- Keep player profile identifiers and provisioning under administrator control.
drop policy if exists "Players can create their own profile" on public.game_profiles;
drop policy if exists "Players can update their own profile" on public.game_profiles;

revoke insert, update, delete on public.game_profiles from anon, authenticated;
grant select on public.game_profiles to authenticated;
