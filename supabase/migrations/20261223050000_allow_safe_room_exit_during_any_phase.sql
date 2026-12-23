-- A player may leave at any time, including during qualification or an active race.
-- Preserve the attempt in the ledger but close it as failed so no orphaned active
-- attempt can block a later room or practice session.
create or replace function public.leave_racing_room(
  p_room_id uuid,
  p_player_id uuid
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_room public.racing_rooms%rowtype;
  next_host uuid;
  leave_time timestamptz := now();
begin
  perform pg_advisory_xact_lock(hashtextextended(p_player_id::text, 0));

  select * into target_room
  from public.racing_rooms
  where id = p_room_id
  for update;

  if not found then return 'not_found'; end if;
  if not exists (
    select 1 from public.racing_room_players
    where room_id = p_room_id and player_id = p_player_id
  ) then
    return 'not_member';
  end if;

  update public.racing_attempts
  set status = 'failed',
      completed_at = leave_time,
      updated_at = leave_time,
      elapsed_ms = greatest(
        0,
        floor(extract(epoch from (
          leave_time - coalesce(
            case when attempt_type = 'race' then target_room.started_at else null end,
            created_at
          )
        )) * 1000)::bigint
      )
  where room_id = p_room_id
    and player_id = p_player_id
    and attempt_type in ('qualification', 'race')
    and status = 'active';

  delete from public.racing_room_players
  where room_id = p_room_id and player_id = p_player_id;

  if target_room.host_player_id = p_player_id then
    select player_id into next_host
    from public.racing_room_players
    where room_id = p_room_id
    order by joined_at asc, player_id asc
    limit 1;

    if next_host is null then
      delete from public.racing_rooms where id = p_room_id;
      return 'room_deleted';
    end if;

    update public.racing_rooms
    set host_player_id = next_host, updated_at = leave_time
    where id = p_room_id;
  end if;

  if target_room.status in ('starting', 'racing')
    and exists (
      select 1 from public.racing_attempts
      where room_id = p_room_id and attempt_type = 'race'
    )
    and not exists (
      select 1 from public.racing_attempts
      where room_id = p_room_id and attempt_type = 'race' and status = 'active'
    ) then
    update public.racing_rooms
    set status = 'finished', updated_at = leave_time
    where id = p_room_id and status in ('starting', 'racing');
  end if;

  return 'left';
end;
$$;

revoke all on function public.leave_racing_room(uuid, uuid) from public, anon, authenticated;
grant execute on function public.leave_racing_room(uuid, uuid) to service_role;
