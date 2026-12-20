grant update (display_name, avatar_key, updated_at) on public.game_profiles to authenticated;

drop policy if exists "Players can update safe profile fields" on public.game_profiles;

create policy "Players can update safe profile fields"
on public.game_profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);
