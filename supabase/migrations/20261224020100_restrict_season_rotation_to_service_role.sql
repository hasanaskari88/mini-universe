-- Season rotation must only be called by the admin Edge Function using service_role.
drop function if exists public.admin_start_universe_season(text);
create or replace function public.admin_start_universe_season(p_name text,p_actor_id uuid)
returns public.universe_seasons
language plpgsql
security definer
set search_path to ''
as $function$
declare
  created public.universe_seasons%rowtype;
  normalized_name text:=trim(coalesce(p_name,''));
begin
  if p_actor_id is null or not exists (
    select 1 from public.game_profiles where id=p_actor_id and role='admin'
  ) then
    raise exception 'admin_only';
  end if;
  if char_length(normalized_name)<2 or char_length(normalized_name)>60 then
    raise exception 'invalid_season_name';
  end if;
  perform pg_advisory_xact_lock(hashtext('grisan-universe-season-rotation'));
  if exists(select 1 from public.universe_seasons where status='active' and lower(name)=lower(normalized_name)) then
    raise exception 'season_name_already_used';
  end if;
  update public.universe_seasons set status='archived',ends_at=now() where status='active';
  insert into public.universe_seasons(name,status,starts_at,created_by)
  values(normalized_name,'active',now(),p_actor_id)
  returning * into created;
  return created;
end;
$function$;
revoke all on function public.admin_start_universe_season(text,uuid) from public,anon,authenticated;
grant execute on function public.admin_start_universe_season(text,uuid) to service_role;
