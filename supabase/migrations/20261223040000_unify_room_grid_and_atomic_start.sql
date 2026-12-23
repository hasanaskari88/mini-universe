-- Production sync automation trigger; schema behavior unchanged.
-- Unified room grid contract: one room mode, one attempt ledger, one atomic start.
alter table public.racing_rooms
  add column if not exists grid_mode text not null default 'qualification';

alter table public.racing_rooms
  drop constraint if exists racing_rooms_grid_mode_check;

alter table public.racing_rooms
  add constraint racing_rooms_grid_mode_check
  check (grid_mode in ('qualification', 'solo_best', 'random'));

-- Host mode changes and ready resets happen in one transaction.
create or replace function public.set_racing_room_grid_mode(
  p_room_id uuid,
  p_host_player_id uuid,
  p_grid_mode text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare target_room public.racing_rooms%rowtype;
begin
  if p_grid_mode is null or p_grid_mode not in ('qualification', 'solo_best', 'random') then
    raise exception 'invalid_grid_mode';
  end if;

  select * into target_room
  from public.racing_rooms
  where id = p_room_id
  for update;

  if not found then raise exception 'room_not_found'; end if;
  if target_room.host_player_id <> p_host_player_id then raise exception 'host_only'; end if;
  if target_room.status <> 'waiting' then raise exception 'room_not_waiting'; end if;

  update public.racing_rooms
  set grid_mode = p_grid_mode, updated_at = now()
  where id = p_room_id;

  update public.racing_room_players
  set is_ready = false
  where room_id = p_room_id;

  return true;
end;
$$;

revoke all on function public.set_racing_room_grid_mode(uuid, uuid, text) from public, anon, authenticated;
grant execute on function public.set_racing_room_grid_mode(uuid, uuid, text) to service_role;

-- Qualification is a placement run only. Practice and official races retain
-- the existing reward formula; no duplicate reward is issued for qualification.
create or replace function public.complete_racing_attempt(
  p_attempt_id uuid, p_player_id uuid, p_expected_round smallint,
  p_correct_count smallint, p_boost smallint, p_completed_at timestamptz default now()
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  target public.racing_attempts%rowtype;
  reward_points integer := 0;
  race_started_at timestamptz;
begin
  select * into target
  from public.racing_attempts
  where id = p_attempt_id and player_id = p_player_id
  for update;

  if not found or target.status <> 'active' or target.current_round <> p_expected_round then
    return false;
  end if;

  if p_expected_round <> 5 or p_correct_count < 0 or p_correct_count > 5 or p_boost < 0 or p_boost > 100 then
    raise exception 'invalid_racing_result';
  end if;

  if target.attempt_type <> 'qualification' then
    reward_points := p_correct_count * 10 + floor(p_boost::numeric / 10)::integer;
  end if;

  if target.attempt_type = 'race' and target.room_id is not null then
    select started_at into race_started_at
    from public.racing_rooms where id = target.room_id;
  end if;

  update public.racing_attempts
  set correct_count = p_correct_count,
      boost = p_boost,
      status = 'completed',
      completed_at = p_completed_at,
      updated_at = p_completed_at,
      elapsed_ms = greatest(
        0,
        floor(extract(epoch from (p_completed_at - coalesce(race_started_at, target.created_at))) * 1000)::bigint
      )
  where id = p_attempt_id;

  if reward_points > 0 then
    insert into public.player_point_events(player_id, points_delta, activity_type, reason, reference_key)
    values (
      p_player_id,
      reward_points,
      'grisan_racing',
      format('Grisan Circuit: %s/5 jawaban benar', p_correct_count),
      'racing:' || p_attempt_id::text
    )
    on conflict (reference_key) do nothing;
  end if;

  return true;
end;
$$;

revoke all on function public.complete_racing_attempt(uuid, uuid, smallint, smallint, smallint, timestamptz)
  from public, anon, authenticated;
grant execute on function public.complete_racing_attempt(uuid, uuid, smallint, smallint, smallint, timestamptz)
  to service_role;

-- Failure is also atomic with elapsed time in the same attempt ledger.
create or replace function public.fail_racing_attempt(
  p_attempt_id uuid,
  p_player_id uuid,
  p_failed_at timestamptz default now()
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  target public.racing_attempts%rowtype;
  race_started_at timestamptz;
begin
  select * into target
  from public.racing_attempts
  where id = p_attempt_id and player_id = p_player_id
  for update;

  if not found or target.status <> 'active' then return false; end if;

  if target.attempt_type = 'race' and target.room_id is not null then
    select started_at into race_started_at
    from public.racing_rooms where id = target.room_id;
  end if;

  update public.racing_attempts
  set status = 'failed',
      completed_at = p_failed_at,
      updated_at = p_failed_at,
      elapsed_ms = greatest(0, floor(extract(epoch from (p_failed_at - coalesce(race_started_at, target.created_at))) * 1000)::bigint)
  where id = p_attempt_id;

  return true;
end;
$$;

revoke all on function public.fail_racing_attempt(uuid, uuid, timestamptz) from public, anon, authenticated;
grant execute on function public.fail_racing_attempt(uuid, uuid, timestamptz) to service_role;

-- Leaving during a live session closes that player's active race attempt.
-- Keep the attempt row so room standings remain complete after a player leaves.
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

  if target_room.status in ('starting', 'racing') then
    update public.racing_attempts
    set status = 'failed',
        completed_at = leave_time,
        updated_at = leave_time,
        elapsed_ms = greatest(
          0,
          floor(extract(epoch from (leave_time - coalesce(target_room.started_at, created_at))) * 1000)::bigint
        )
    where room_id = p_room_id
      and player_id = p_player_id
      and attempt_type = 'race'
      and status = 'active';
  end if;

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

-- The Edge Function generates each player's first question. This transaction
-- validates the complete room, computes/persists the grid, creates all race
-- attempts, and schedules the shared countdown atomically.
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
  qualified_count integer;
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

  -- If the host chooses a non-qualification grid, any unfinished room
  -- qualification is closed as failed in this same start transaction.
  -- Active solo practice is never touched and still blocks the start.
  if target_room.grid_mode <> 'qualification' then
    update public.racing_attempts
    set status = 'failed',
        completed_at = now(),
        updated_at = now(),
        elapsed_ms = greatest(0, floor(extract(epoch from (now() - created_at)) * 1000)::bigint)
    where room_id = p_room_id
      and attempt_type = 'qualification'
      and status = 'active';
  end if;

  select count(*) into active_count
  from public.racing_attempts a
  join public.racing_room_players rp on rp.player_id = a.player_id
  where rp.room_id = p_room_id and a.status = 'active';

  if active_count > 0 then raise exception 'player_has_active_attempt'; end if;

  if target_room.grid_mode = 'qualification' then
    select count(*) into qualified_count
    from public.racing_room_players rp
    join public.racing_attempts a
      on a.room_id = rp.room_id
     and a.player_id = rp.player_id
     and a.attempt_type = 'qualification'
     and a.status = 'completed'
    where rp.room_id = p_room_id;

    if qualified_count <> member_count then raise exception 'qualification_incomplete'; end if;
  end if;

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

  -- Qualification / solo-best ranking is computed here, never in the browser.
  for member in
    with room_members as (
      select rp.player_id
      from public.racing_room_players rp
      where rp.room_id = p_room_id
    ),
    qualification as (
      select distinct on (a.player_id)
        a.player_id, a.correct_count, a.boost,
        coalesce(a.elapsed_ms, greatest(0, floor(extract(epoch from (a.completed_at - a.created_at)) * 1000)::bigint)) as elapsed_ms
      from public.racing_attempts a
      join room_members rm on rm.player_id = a.player_id
      where a.room_id = p_room_id
        and a.attempt_type = 'qualification'
        and a.status = 'completed'
      order by a.player_id, a.correct_count desc, coalesce(a.elapsed_ms, greatest(0, floor(extract(epoch from (a.completed_at - a.created_at)) * 1000)::bigint)) asc, a.boost desc, a.completed_at asc, a.id asc
    ),
    solo_best as (
      select distinct on (a.player_id)
        a.player_id, a.correct_count, a.boost,
        coalesce(a.elapsed_ms, greatest(0, floor(extract(epoch from (a.completed_at - a.created_at)) * 1000)::bigint)) as elapsed_ms
      from public.racing_attempts a
      join room_members rm on rm.player_id = a.player_id
      where a.room_id is null
        and a.attempt_type = 'practice'
        and a.status = 'completed'
        and a.question ->> 'grade' = target_room.grade::text
      order by a.player_id, a.correct_count desc, coalesce(a.elapsed_ms, greatest(0, floor(extract(epoch from (a.completed_at - a.created_at)) * 1000)::bigint)) asc, a.boost desc, a.completed_at asc, a.id asc
    )
    select
      rm.player_id,
      case when target_room.grid_mode = 'qualification' then q.correct_count else s.correct_count end as correct_count,
      case when target_room.grid_mode = 'qualification' then q.elapsed_ms else s.elapsed_ms end as elapsed_ms,
      case when target_room.grid_mode = 'qualification' then q.boost else s.boost end as boost,
      case
        when target_room.grid_mode = 'solo_best' and s.player_id is null then 0
        else 1
      end as has_result
    from room_members rm
    left join qualification q on q.player_id = rm.player_id
    left join solo_best s on s.player_id = rm.player_id
    order by
      case when target_room.grid_mode = 'random' then random() end,
      case when target_room.grid_mode = 'solo_best' then
        case when s.player_id is null then 0 else 1 end
      end desc,
      case when target_room.grid_mode = 'solo_best' and s.player_id is null then random() end,
      case when target_room.grid_mode = 'qualification' then q.correct_count
           when target_room.grid_mode = 'solo_best' then s.correct_count end desc nulls last,
      case when target_room.grid_mode = 'qualification' then q.elapsed_ms
           when target_room.grid_mode = 'solo_best' then s.elapsed_ms end asc nulls last,
      case when target_room.grid_mode = 'qualification' then q.boost
           when target_room.grid_mode = 'solo_best' then s.boost end desc nulls last,
      rm.player_id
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
