create table if not exists public.racing_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique check (room_code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  host_player_id uuid not null references public.game_profiles(id) on delete cascade,
  grade smallint not null default 3 check (grade between 3 and 6),
  max_players smallint not null default 8 check (max_players between 2 and 8),
  status text not null default 'waiting' check (status in ('waiting','starting','racing','finished','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '60 minutes'),
  started_at timestamptz
);
create index if not exists racing_rooms_waiting_idx on public.racing_rooms(status, expires_at, created_at desc);
create table if not exists public.racing_room_players (
  room_id uuid not null references public.racing_rooms(id) on delete cascade,
  player_id uuid not null references public.game_profiles(id) on delete cascade,
  is_ready boolean not null default false,
  joined_at timestamptz not null default now(),
  primary key (room_id, player_id)
);
create index if not exists racing_room_players_player_idx on public.racing_room_players(player_id, joined_at desc);
alter table public.racing_rooms enable row level security;
alter table public.racing_room_players enable row level security;
revoke all on table public.racing_rooms from anon, authenticated;
revoke all on table public.racing_room_players from anon, authenticated;
grant all on table public.racing_rooms to service_role;
grant all on table public.racing_room_players to service_role;
grant select on table public.racing_room_players to authenticated;
create policy "players can view their own room memberships" on public.racing_room_players
  for select to authenticated using (player_id = (select auth.uid()));
create or replace function public.join_racing_room(p_room_id uuid, p_player_id uuid)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare target_room public.racing_rooms%rowtype; member_count integer;
begin
  select * into target_room from public.racing_rooms where id = p_room_id for update;
  if not found then return 'not_found'; end if;
  if target_room.status <> 'waiting' or target_room.expires_at <= now() then return 'closed'; end if;
  if exists (select 1 from public.racing_room_players where room_id = p_room_id and player_id = p_player_id) then return 'already_joined'; end if;
  if exists (
    select 1 from public.racing_room_players rp join public.racing_rooms r on r.id = rp.room_id
    where rp.player_id = p_player_id and r.status in ('waiting','starting','racing') and r.expires_at > now()
  ) then return 'already_in_room'; end if;
  select count(*) into member_count from public.racing_room_players where room_id = p_room_id;
  if member_count >= target_room.max_players then return 'full'; end if;
  insert into public.racing_room_players(room_id, player_id) values (p_room_id, p_player_id);
  return 'joined';
end;
$$;
revoke all on function public.join_racing_room(uuid, uuid) from public, anon, authenticated;
grant execute on function public.join_racing_room(uuid, uuid) to service_role;
create policy "room members can receive room broadcasts" on realtime.messages
  for select to authenticated using (
    realtime.topic() like 'racing-room:%'
    and exists (select 1 from public.racing_room_players rp
      where rp.room_id::text = split_part(realtime.topic(), ':', 2) and rp.player_id = (select auth.uid()))
  );
create policy "room members can send room broadcasts" on realtime.messages
  for insert to authenticated with check (
    realtime.topic() like 'racing-room:%'
    and exists (select 1 from public.racing_room_players rp
      where rp.room_id::text = split_part(realtime.topic(), ':', 2) and rp.player_id = (select auth.uid()))
  );
