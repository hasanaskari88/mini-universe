-- Expand the room limit coherently at the database boundary.
-- Existing rooms retain their stored max_players; newly created rooms use 15.
alter table public.racing_rooms
  alter column max_players set default 15;

alter table public.racing_rooms
  drop constraint if exists racing_rooms_max_players_check;

alter table public.racing_rooms
  add constraint racing_rooms_max_players_check
  check (max_players between 2 and 15);

create or replace function public.create_racing_room(
  p_room_code text,
  p_host_player_id uuid,
  p_grade smallint default 3
)
returns uuid language plpgsql security definer set search_path = public, pg_temp as $$
declare new_room_id uuid;
begin
  if p_room_code !~ '^[A-HJ-NP-Z2-9]{6}$' then raise exception 'invalid_room_code'; end if;
  if p_grade not in (3, 4, 5, 6) then raise exception 'invalid_grade'; end if;

  perform pg_advisory_xact_lock(hashtextextended(p_host_player_id::text, 0));
  if exists (select 1 from public.racing_room_players where player_id = p_host_player_id) then
    raise exception 'already_in_room';
  end if;

  insert into public.racing_rooms(room_code, host_player_id, grade, max_players)
  values (p_room_code, p_host_player_id, p_grade, 15)
  returning id into new_room_id;

  insert into public.racing_room_players(room_id, player_id)
  values (new_room_id, p_host_player_id);

  return new_room_id;
exception when unique_violation then
  return null;
end;
$$;

revoke all on function public.create_racing_room(text, uuid, smallint) from public, anon, authenticated;
grant execute on function public.create_racing_room(text, uuid, smallint) to service_role;
