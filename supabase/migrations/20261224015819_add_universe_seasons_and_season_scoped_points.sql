-- Restore the season foundation that is already active in Production.
create table if not exists public.universe_seasons (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(btrim(name)) between 2 and 60),
  status text not null default 'active' check (status in ('active','archived')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  created_by uuid references public.game_profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint universe_seasons_check check (
    (status='active' and ends_at is null) or (status='archived' and ends_at is not null)
  )
);
create unique index if not exists universe_seasons_one_active_idx
  on public.universe_seasons(status) where status='active';
alter table public.universe_seasons enable row level security;
revoke all on public.universe_seasons from anon, authenticated;
grant all on public.universe_seasons to service_role;

alter table public.racing_attempts
  add column if not exists season_id uuid references public.universe_seasons(id) on delete restrict;
alter table public.player_point_events
  add column if not exists season_id uuid references public.universe_seasons(id) on delete restrict;
create index if not exists racing_attempts_season_status_idx
  on public.racing_attempts(season_id,status,completed_at desc);
create index if not exists player_point_events_season_player_idx
  on public.player_point_events(season_id,player_id);

insert into public.universe_seasons(name,status,starts_at)
select 'Season 1','active',now()
where not exists(select 1 from public.universe_seasons where status='active');

update public.racing_attempts
set season_id=(select id from public.universe_seasons where status='active' limit 1)
where season_id is null;

update public.player_point_events e
set season_id=coalesce(
  case
    when e.reference_key like 'racing:%'
      and substring(e.reference_key from 8) ~* '^[0-9a-f-]{36}$'
    then (select a.season_id from public.racing_attempts a where a.id=(substring(e.reference_key from 8))::uuid)
    else null
  end,
  (select id from public.universe_seasons where status='active' limit 1)
)
where e.season_id is null;

create or replace function public.assign_active_universe_season()
returns trigger
language plpgsql
security definer
set search_path to ''
as $function$
declare
  linked_season uuid;
begin
  if new.season_id is not null then return new; end if;
  if tg_table_name='player_point_events'
     and new.reference_key like 'racing:%'
     and substring(new.reference_key from 8) ~* '^[0-9a-f-]{36}$' then
    select season_id into linked_season
    from public.racing_attempts
    where id=(substring(new.reference_key from 8))::uuid;
  end if;
  if linked_season is not null then
    new.season_id:=linked_season;
  else
    select id into new.season_id from public.universe_seasons where status='active' limit 1;
  end if;
  if new.season_id is null then raise exception 'no_active_universe_season'; end if;
  return new;
end;
$function$;

drop trigger if exists racing_attempts_assign_season on public.racing_attempts;
create trigger racing_attempts_assign_season
before insert on public.racing_attempts
for each row execute function public.assign_active_universe_season();
drop trigger if exists player_point_events_assign_season on public.player_point_events;
create trigger player_point_events_assign_season
before insert on public.player_point_events
for each row execute function public.assign_active_universe_season();

create or replace function public.complete_racing_attempt(
  p_attempt_id uuid,
  p_player_id uuid,
  p_expected_round smallint,
  p_correct_count smallint,
  p_boost smallint,
  p_completed_at timestamptz default now()
) returns boolean
language plpgsql
security definer
set search_path to ''
as $function$
declare
  target public.racing_attempts%rowtype;
  reward_points integer:=0;
  race_started_at timestamptz;
begin
  select * into target from public.racing_attempts
  where id=p_attempt_id and player_id=p_player_id for update;
  if not found or target.status<>'active' or target.current_round<>p_expected_round then return false; end if;
  if p_expected_round<>5 or p_correct_count<0 or p_correct_count>5 or p_boost<0 or p_boost>100 then
    raise exception 'invalid_racing_result';
  end if;
  if target.attempt_type<>'qualification' then
    reward_points:=p_correct_count*10+floor(p_boost::numeric/10)::integer;
  end if;
  if target.attempt_type='race' and target.room_id is not null then
    select started_at into race_started_at from public.racing_rooms where id=target.room_id;
  end if;
  update public.racing_attempts
  set correct_count=p_correct_count,boost=p_boost,status='completed',
      completed_at=p_completed_at,updated_at=p_completed_at,
      elapsed_ms=greatest(0,floor(extract(epoch from (p_completed_at-coalesce(race_started_at,target.created_at)))*1000)::bigint)
  where id=p_attempt_id;
  if reward_points>0 then
    insert into public.player_point_events(player_id,points_delta,activity_type,reason,reference_key,season_id)
    values(p_player_id,reward_points,'grisan_racing',
      format('Grisan Circuit: %s/5 jawaban benar',p_correct_count),
      'racing:'||p_attempt_id::text,target.season_id)
    on conflict(reference_key) do nothing;
  end if;
  return true;
end;
$function$;
revoke all on function public.complete_racing_attempt(uuid,uuid,smallint,smallint,smallint,timestamptz) from public,anon,authenticated;
grant execute on function public.complete_racing_attempt(uuid,uuid,smallint,smallint,smallint,timestamptz) to service_role;

create or replace function public.admin_start_universe_season(p_name text)
returns public.universe_seasons
language plpgsql
security definer
set search_path to ''
as $function$
declare
  created public.universe_seasons%rowtype;
  normalized_name text:=trim(coalesce(p_name,''));
  actor uuid:=auth.uid();
begin
  if actor is null or not exists(select 1 from public.game_profiles where id=actor and role='admin') then
    raise exception 'admin_only';
  end if;
  if char_length(normalized_name)<2 or char_length(normalized_name)>60 then
    raise exception 'invalid_season_name';
  end if;
  perform pg_advisory_xact_lock(hashtext('grisan-universe-season-rotation'));
  if exists(select 1 from public.universe_seasons where lower(name)=lower(normalized_name)) then
    raise exception 'season_name_already_used';
  end if;
  update public.universe_seasons set status='archived',ends_at=now() where status='active';
  insert into public.universe_seasons(name,status,starts_at,created_by)
  values(normalized_name,'active',now(),actor) returning * into created;
  return created;
end;
$function$;
revoke all on function public.admin_start_universe_season(text) from public,anon;
grant execute on function public.admin_start_universe_season(text) to authenticated,service_role;
