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
  values (p_room_code, p_host_player_id, p_grade, 8) returning id into new_room_id;
  insert into public.racing_room_players(room_id, player_id) values (new_room_id, p_host_player_id);
  return new_room_id;
exception when unique_violation then return null;
end;
$$;
revoke all on function public.create_racing_room(text, uuid, smallint) from public, anon, authenticated;
grant execute on function public.create_racing_room(text, uuid, smallint) to service_role;

create or replace function public.leave_racing_room(p_room_id uuid, p_player_id uuid)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare target_room public.racing_rooms%rowtype; next_host uuid;
begin
  perform pg_advisory_xact_lock(hashtextextended(p_player_id::text, 0));
  select * into target_room from public.racing_rooms where id = p_room_id for update;
  if not found then return 'not_found'; end if;
  if not exists (select 1 from public.racing_room_players where room_id = p_room_id and player_id = p_player_id) then
    return 'not_member';
  end if;
  delete from public.racing_room_players where room_id = p_room_id and player_id = p_player_id;
  if target_room.host_player_id = p_player_id then
    select player_id into next_host from public.racing_room_players
    where room_id = p_room_id order by joined_at asc, player_id asc limit 1;
    if next_host is null then
      delete from public.racing_rooms where id = p_room_id;
      return 'room_deleted';
    end if;
    update public.racing_rooms set host_player_id = next_host, updated_at = now() where id = p_room_id;
  end if;
  return 'left';
end;
$$;
revoke all on function public.leave_racing_room(uuid, uuid) from public, anon, authenticated;
grant execute on function public.leave_racing_room(uuid, uuid) to service_role;

create or replace function public.broadcast_racing_room_changes()
returns trigger language plpgsql security definer set search_path = pg_catalog, public as $$
declare target_room_id uuid;
begin
  if tg_table_name = 'racing_rooms' then target_room_id := coalesce(new.id, old.id);
  else target_room_id := coalesce(new.room_id, old.room_id);
  end if;
  if target_room_id is not null then
    perform realtime.send(jsonb_build_object('roomId', target_room_id), 'room_changed',
      'racing-room:' || target_room_id::text, true);
  end if;
  return null;
end;
$$;
revoke all on function public.broadcast_racing_room_changes() from public, anon, authenticated;

drop trigger if exists racing_room_players_broadcast_changes on public.racing_room_players;
create trigger racing_room_players_broadcast_changes after insert or update or delete
on public.racing_room_players for each row execute function public.broadcast_racing_room_changes();

drop trigger if exists racing_rooms_broadcast_changes on public.racing_rooms;
create trigger racing_rooms_broadcast_changes after update of host_player_id, status
on public.racing_rooms for each row execute function public.broadcast_racing_room_changes();

drop policy if exists "room members can send room broadcasts" on realtime.messages;
