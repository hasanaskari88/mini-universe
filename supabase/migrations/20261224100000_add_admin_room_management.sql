-- Admin room control is server-only. Keep closed rooms and race attempts as history.
create table if not exists public.racing_room_admin_events (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null,
  actor_player_id uuid references public.game_profiles(id) on delete set null,
  action text not null check (action in ('force_closed')),
  reason text,
  created_at timestamptz not null default now()
);

create index if not exists racing_room_admin_events_room_created_idx
  on public.racing_room_admin_events(room_id, created_at desc);

alter table public.racing_room_admin_events enable row level security;
revoke all on public.racing_room_admin_events from anon, authenticated;
grant all on public.racing_room_admin_events to service_role;

create or replace function public.force_close_racing_room(
  p_room_id uuid,
  p_actor_player_id uuid,
  p_reason text default null
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_room public.racing_rooms%rowtype;
  closed_at timestamptz := now();
  safe_reason text := nullif(left(trim(coalesce(p_reason, '')), 300), '');
begin
  if not exists (
    select 1 from public.game_profiles
    where id = p_actor_player_id and role = 'admin'
  ) then
    raise exception 'admin_only';
  end if;

  select * into target_room
  from public.racing_rooms
  where id = p_room_id
  for update;

  if not found then return 'not_found'; end if;
  if target_room.status in ('finished', 'cancelled') then
    return target_room.status;
  end if;

  update public.racing_attempts
  set status = 'failed',
      completed_at = closed_at,
      updated_at = closed_at,
      elapsed_ms = greatest(
        0,
        floor(extract(epoch from (
          closed_at - coalesce(
            case when attempt_type = 'race' then target_room.started_at else null end,
            created_at
          )
        )) * 1000)::bigint
      )
  where room_id = p_room_id
    and status = 'active';

  update public.racing_rooms
  set status = 'cancelled', updated_at = closed_at
  where id = p_room_id;

  delete from public.racing_room_players
  where room_id = p_room_id;

  insert into public.racing_room_admin_events(room_id, actor_player_id, action, reason)
  values (p_room_id, p_actor_player_id, 'force_closed', safe_reason);

  return 'closed';
end;
$$;

revoke all on function public.force_close_racing_room(uuid, uuid, text)
  from public, anon, authenticated;
grant execute on function public.force_close_racing_room(uuid, uuid, text)
  to service_role;
