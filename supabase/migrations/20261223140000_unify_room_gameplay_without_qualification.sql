-- One active room flow: ready -> shared start -> random grid -> race.
-- Legacy qualification attempts remain as history but are never room state.
alter table public.racing_rooms alter column grid_mode set default 'random';
update public.racing_rooms set grid_mode='random',updated_at=now() where status='waiting' and grid_mode<>'random';
comment on column public.racing_rooms.grid_mode is 'Deprecated compatibility column. Active room gameplay always uses a server-random starting grid.';
create or replace function public.start_racing_room(
  p_room_id uuid,
  p_host_player_id uuid,
  p_questions jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_room public.racing_rooms%rowtype;
  member_count integer;
  ready_count integer;
  active_count integer;
  member record;
  question_data jsonb;
  next_position smallint := 0;
  scheduled_start timestamptz;
  result_rows jsonb;
begin
  select * into target_room
  from public.racing_rooms
  where id = p_room_id
  for update;

  if not found then raise exception 'room_not_found'; end if;

  -- Idempotent retry/reconnect: return the already-created session unchanged.
  if target_room.status in ('starting', 'racing') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'playerId', a.player_id,
      'attemptId', a.id,
      'gridPosition', a.grid_position,
      'question', a.question,
      'currentRound', a.current_round,
      'correctCount', a.correct_count,
      'boost', a.boost
    ) order by a.grid_position), '[]'::jsonb)
    into result_rows
    from public.racing_attempts a
    where a.room_id = p_room_id and a.attempt_type = 'race';

    return jsonb_build_object(
      'roomId', p_room_id,
      'status', target_room.status,
      'startedAt', target_room.started_at,
      'attempts', result_rows
    );
  end if;

  if target_room.status <> 'waiting' or target_room.expires_at <= now() then
    raise exception 'room_not_waiting';
  end if;
  if target_room.host_player_id <> p_host_player_id then raise exception 'host_only'; end if;

  -- Lock the complete roster so readiness/membership cannot change mid-start.
  perform 1
  from public.racing_room_players
  where room_id = p_room_id
  for update;

  select count(*), count(*) filter (where is_ready)
  into member_count, ready_count
  from public.racing_room_players
  where room_id = p_room_id;

  if member_count < 2 then raise exception 'minimum_two_players'; end if;
  if member_count > target_room.max_players then raise exception 'room_capacity_exceeded'; end if;
  if ready_count <> member_count then raise exception 'all_players_must_be_ready'; end if;

  -- Close legacy active qualification attempts for current members, including
  -- attempts detached when an expired room was cleaned up. Keep history, not a room gate.
  update public.racing_attempts
  set status = 'failed', completed_at = now(), updated_at = now(),
      elapsed_ms = greatest(0, floor(extract(epoch from (now() - created_at)) * 1000)::bigint)
  where player_id in (
    select player_id from public.racing_room_players where room_id = p_room_id
  )
    and attempt_type = 'qualification'
    and status = 'active';

  select count(*) into active_count
  from public.racing_attempts a
  join public.racing_room_players rp on rp.player_id = a.player_id
  where rp.room_id = p_room_id and a.status = 'active';

  if active_count > 0 then raise exception 'player_has_active_attempt'; end if;

  -- Validate all first questions before inserting any attempt.
  for member in
    select player_id from public.racing_room_players where room_id = p_room_id
  loop
    question_data := p_questions -> member.player_id::text;
    if question_data is null
      or jsonb_typeof(question_data) <> 'object'
      or coalesce(question_data ->> 'grade', '') <> target_room.grade::text
      or jsonb_typeof(question_data -> 'choices') is distinct from 'array'
      or question_data ->> 'prompt' is null
      or question_data ->> 'answer' is null
      or question_data ->> 'hint' is null then
      raise exception 'missing_or_invalid_race_question';
    end if;
  end loop;

  -- Start timestamp is shared by the countdown and first-question timer.
  scheduled_start := now() + interval '5 seconds';

  -- Server is the only authority for the random starting grid.
  for member in
    select player_id from public.racing_room_players
    where room_id = p_room_id order by random(), player_id
  loop
    next_position := next_position + 1;
    question_data := p_questions -> member.player_id::text;

    insert into public.racing_attempts(
      player_id, room_id, attempt_type, grid_position,
      question, current_round, correct_count, boost, status, question_started_at
    )
    values (
      member.player_id, p_room_id, 'race', next_position,
      question_data, 1, 0, 0, 'active', scheduled_start
    );
  end loop;

  update public.racing_rooms
  set status = 'starting',
      started_at = scheduled_start,
      updated_at = now()
  where id = p_room_id;

  select coalesce(jsonb_agg(jsonb_build_object(
    'playerId', a.player_id,
    'attemptId', a.id,
    'gridPosition', a.grid_position,
      'question', a.question,
      'currentRound', a.current_round,
      'correctCount', a.correct_count,
      'boost', a.boost
  ) order by a.grid_position), '[]'::jsonb)
  into result_rows
  from public.racing_attempts a
  where a.room_id = p_room_id and a.attempt_type = 'race';

  return jsonb_build_object(
    'roomId', p_room_id,
    'status', 'starting',
    'startedAt', scheduled_start,
    'attempts', result_rows
  );
end;
$$;

revoke all on function public.start_racing_room(uuid, uuid, jsonb) from public, anon, authenticated;
grant execute on function public.start_racing_room(uuid, uuid, jsonb) to service_role;