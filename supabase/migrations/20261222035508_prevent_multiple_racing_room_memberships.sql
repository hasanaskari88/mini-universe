create unique index if not exists racing_room_players_one_room_per_player_idx
  on public.racing_room_players(player_id);

create or replace function public.join_racing_room(p_room_id uuid, p_player_id uuid)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare
  target_room public.racing_rooms%rowtype;
  member_count integer;
begin
  perform pg_advisory_xact_lock(hashtextextended(p_player_id::text, 0));
  select * into target_room from public.racing_rooms where id = p_room_id for update;
  if not found then return 'not_found'; end if;
  if target_room.status <> 'waiting' or target_room.expires_at <= now() then return 'closed'; end if;
  if exists (select 1 from public.racing_room_players where room_id = p_room_id and player_id = p_player_id) then return 'already_joined'; end if;
  if exists (select 1 from public.racing_room_players where player_id = p_player_id) then return 'already_in_room'; end if;
  select count(*) into member_count from public.racing_room_players where room_id = p_room_id;
  if member_count >= target_room.max_players then return 'full'; end if;
  insert into public.racing_room_players(room_id, player_id) values (p_room_id, p_player_id);
  return 'joined';
end;
$$;
revoke all on function public.join_racing_room(uuid, uuid) from public, anon, authenticated;
grant execute on function public.join_racing_room(uuid, uuid) to service_role;
