-- Misi Pulau free-roam: independent player movement, 20-question runs, and durable speed records.
-- Broadcast movement remains ephemeral; only milestone checkpoints and final results touch Postgres.

drop policy if exists "misi pulau players can send own realtime updates" on realtime.messages;
create policy "misi pulau players can send own realtime updates"
on realtime.messages
for insert
to authenticated
with check (
  realtime.messages.extension = 'broadcast'
  and (select realtime.topic()) ~ '^racing-room:[0-9a-f-]{36}$'
  and payload ->> 'roomId' = split_part((select realtime.topic()), ':', 2)
  and payload ->> 'playerId' = (select auth.uid())::text
  and (
    (
      event = 'player_move'
      and payload ->> 'type' = 'player_move'
      and exists (
        select 1 from public.racing_rooms r
        join public.racing_room_players rp on rp.room_id = r.id
        where r.id::text = split_part((select realtime.topic()), ':', 2)
          and r.game_slug = 'misi-pulau'
          and r.status = 'starting'
          and rp.player_id = (select auth.uid())
      )
    )
    or
    (
      event = 'player_finished'
      and payload ->> 'type' = 'player_finished'
      and exists (
        select 1 from public.racing_rooms r
        join public.racing_room_players rp on rp.room_id = r.id
        where r.id::text = split_part((select realtime.topic()), ':', 2)
          and r.game_slug = 'misi-pulau'
          and r.status in ('starting', 'finished')
          and rp.player_id = (select auth.uid())
      )
    )
  )
);

create table if not exists public.misi_pulau_records (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.game_profiles(id) on delete cascade,
  run_id uuid not null,
  season_id uuid not null references public.universe_seasons(id) on delete restrict,
  mode text not null check (mode in ('solo','room')),
  elapsed_ms integer not null check (elapsed_ms between 1000 and 7200000),
  correct_count smallint not null check (correct_count between 0 and 20),
  total_questions smallint not null check (total_questions = 20),
  wrong_answers smallint not null default 0 check (wrong_answers between 0 and 1000),
  points_awarded integer not null check (points_awarded between 0 and 5000),
  completed_at timestamptz not null default now(),
  constraint misi_pulau_records_player_run_key unique (player_id, run_id),
  constraint misi_pulau_records_completed_questions check (correct_count = total_questions)
);
create index if not exists misi_pulau_records_season_speed_idx
  on public.misi_pulau_records(season_id, elapsed_ms asc, points_awarded desc, completed_at asc);
create index if not exists misi_pulau_records_player_history_idx
  on public.misi_pulau_records(player_id, completed_at desc);
alter table public.misi_pulau_records enable row level security;
revoke all on public.misi_pulau_records from public, anon, authenticated;
grant select, insert, update, delete on public.misi_pulau_records to service_role;
comment on table public.misi_pulau_records is 'Every completed Misi Pulau run, including players outside the visible Hall of Fame top list.';

create or replace function public.record_misi_pulau_result(
  p_run_id uuid,
  p_elapsed_ms integer,
  p_correct_count integer,
  p_total_questions integer,
  p_wrong_answers integer default 0,
  p_mode text default 'solo'
) returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  caller_id uuid := auth.uid();
  active_season_id uuid;
  saved public.misi_pulau_records%rowtype;
  inserted_rows integer := 0;
  reward_points integer;
  event_key text;
begin
  if caller_id is null then raise exception 'authentication_required'; end if;
  if p_run_id is null
     or p_elapsed_ms is null or p_elapsed_ms < 1000 or p_elapsed_ms > 7200000
     or p_correct_count is null or p_correct_count <> 20 or p_total_questions is null or p_total_questions <> 20
     or p_wrong_answers is null or p_wrong_answers < 0 or p_wrong_answers > 1000
     or p_mode is null or p_mode not in ('solo','room') then
    raise exception 'invalid_misi_pulau_result';
  end if;
  if not exists (select 1 from public.game_profiles where id=caller_id and role in ('player','admin')) then
    raise exception 'player_profile_required';
  end if;
  if not exists (select 1 from public.universe_games where slug='misi-pulau' and is_active=true) then
    raise exception 'game_not_available';
  end if;
  select id into active_season_id from public.universe_seasons where status='active' limit 1;
  if active_season_id is null then raise exception 'active_season_required'; end if;

  reward_points := greatest(0, least(5000,
    200 + greatest(0, 200 - floor(p_elapsed_ms::numeric / 5000)::integer) - p_wrong_answers * 5
  ));
  event_key := 'misi-pulau:' || caller_id::text || ':' || p_run_id::text;

  insert into public.misi_pulau_records(
    player_id,run_id,season_id,mode,elapsed_ms,correct_count,total_questions,wrong_answers,points_awarded,completed_at
  ) values (
    caller_id,p_run_id,active_season_id,p_mode,p_elapsed_ms,p_correct_count,p_total_questions,p_wrong_answers,reward_points,now()
  ) on conflict(player_id,run_id) do nothing;
  get diagnostics inserted_rows = row_count;

  select * into saved from public.misi_pulau_records
  where player_id=caller_id and run_id=p_run_id;

  if inserted_rows > 0 and saved.points_awarded > 0 then
    insert into public.player_point_events(player_id,points_delta,activity_type,reason,reference_key,season_id)
    values(caller_id,saved.points_awarded,'universe_game',
      format('Misi Pulau: %s/20 soal, %s detik, %s jawaban salah',
        saved.correct_count,round(saved.elapsed_ms::numeric/1000,1),saved.wrong_answers),
      event_key,active_season_id)
    on conflict(reference_key) do nothing;
  end if;

  return jsonb_build_object(
    'ok',true,'duplicate',inserted_rows=0,'recordId',saved.id,
    'pointsAwarded',saved.points_awarded,'elapsedMs',saved.elapsed_ms,
    'correctCount',saved.correct_count,'totalQuestions',saved.total_questions,
    'wrongAnswers',saved.wrong_answers,'seasonId',saved.season_id
  );
end;
$function$;
revoke all on function public.record_misi_pulau_result(uuid,integer,integer,integer,integer,text) from public,anon;
grant execute on function public.record_misi_pulau_result(uuid,integer,integer,integer,integer,text) to authenticated;

-- Version 2 checkpoint stores only resume-critical data; no per-movement database writes.
create or replace function public.save_misi_pulau_checkpoint(p_checkpoint jsonb)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  caller_id uuid := auth.uid();
  match_value uuid;
  pos jsonb;
  question_ids jsonb;
  saved_at timestamptz;
begin
  if caller_id is null then raise exception 'authentication_required'; end if;
  if p_checkpoint is null or jsonb_typeof(p_checkpoint) <> 'object'
     or pg_column_size(p_checkpoint) > 2048 then
    raise exception 'invalid_checkpoint';
  end if;
  if (select count(*) from jsonb_object_keys(p_checkpoint)) <> 6
     or exists(select 1 from jsonb_object_keys(p_checkpoint) k
       where k not in ('version','matchId','position','completedQuestionIds','wrongAnswers','startedAt')) then
    raise exception 'invalid_checkpoint_shape';
  end if;
  if coalesce(p_checkpoint->>'version','') <> '2'
     or length(coalesce(p_checkpoint->>'matchId','')) <> 36
     or coalesce(p_checkpoint->>'matchId','') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then
    raise exception 'invalid_checkpoint_match';
  end if;
  match_value := (p_checkpoint->>'matchId')::uuid;
  pos := p_checkpoint->'position';
  if jsonb_typeof(pos) <> 'object'
     or (select count(*) from jsonb_object_keys(pos)) <> 3
     or coalesce(jsonb_typeof(pos->'x'),'') <> 'number'
     or coalesce(jsonb_typeof(pos->'z'),'') <> 'number'
     or coalesce(jsonb_typeof(pos->'rotation'),'') <> 'number'
     or (pos->>'x')::numeric not between -30 and 30
     or (pos->>'z')::numeric not between -30 and 30
     or (pos->>'rotation')::numeric not between -7 and 7 then
    raise exception 'invalid_checkpoint_position';
  end if;
  question_ids := p_checkpoint->'completedQuestionIds';
  if coalesce(jsonb_typeof(question_ids),'') <> 'array' or jsonb_array_length(question_ids) > 20
     or exists(select 1 from jsonb_array_elements_text(question_ids) as q(value)
       where q.value !~ '^soal-(0[1-9]|1[0-9]|20)$')
     or jsonb_array_length(question_ids) <>
       (select count(distinct q.value) from jsonb_array_elements_text(question_ids) as q(value)) then
    raise exception 'invalid_checkpoint_questions';
  end if;
  if coalesce(jsonb_typeof(p_checkpoint->'wrongAnswers'),'') <> 'number'
     or (p_checkpoint->>'wrongAnswers')::numeric not between 0 and 1000
     or floor((p_checkpoint->>'wrongAnswers')::numeric) <> (p_checkpoint->>'wrongAnswers')::numeric then
    raise exception 'invalid_checkpoint_errors';
  end if;
  if coalesce(jsonb_typeof(p_checkpoint->'startedAt'),'') <> 'number'
     or (p_checkpoint->>'startedAt')::numeric not between 1000000000000 and 9999999999999 then
    raise exception 'invalid_checkpoint_started_at';
  end if;
  if not exists(select 1 from public.game_profiles where id=caller_id and role in ('player','admin')) then
    raise exception 'player_profile_required';
  end if;

  insert into public.misi_pulau_progress(player_id,match_id,checkpoint,updated_at)
  values(caller_id,match_value,p_checkpoint,now())
  on conflict(player_id) do update
    set match_id=excluded.match_id,checkpoint=excluded.checkpoint,updated_at=excluded.updated_at
  returning updated_at into saved_at;
  return jsonb_build_object('saved',true,'updatedAt',saved_at);
end;
$function$;
revoke all on function public.save_misi_pulau_checkpoint(jsonb) from public,anon;
grant execute on function public.save_misi_pulau_checkpoint(jsonb) to authenticated;
