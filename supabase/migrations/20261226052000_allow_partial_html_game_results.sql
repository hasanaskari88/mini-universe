-- Casual HTML Hub Games can end before all five quiz stops are reached.
-- Store the answered prefix and award points for correct answers only.
create or replace function public.complete_universe_game_session(
  p_session_id uuid,
  p_player_id uuid,
  p_answers jsonb,
  p_completed_at timestamptz default now()
) returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  target public.universe_game_sessions%rowtype;
  question jsonb;
  answer_value jsonb;
  selected_index integer;
  correct_total integer := 0;
  question_index integer := 0;
  reward_points integer := 0;
begin
  select * into target
  from public.universe_game_sessions
  where id = p_session_id and player_id = p_player_id
  for update;

  if not found then
    raise exception 'game_session_not_found';
  end if;

  if target.status = 'completed' then
    return jsonb_build_object(
      'sessionId', target.id,
      'status', target.status,
      'correctCount', target.correct_count,
      'totalQuestions', target.total_questions,
      'pointsAwarded', target.points_awarded,
      'duplicate', true,
      'completedAt', target.completed_at
    );
  end if;

  if target.status <> 'active' or target.expires_at <= p_completed_at then
    raise exception 'game_session_not_active';
  end if;

  if jsonb_typeof(p_answers) <> 'array'
     or jsonb_array_length(p_answers) > target.total_questions then
    raise exception 'invalid_game_answers';
  end if;

  for question in
    select value from jsonb_array_elements(target.question_snapshot) as items(value)
  loop
    answer_value := p_answers -> question_index;
    if answer_value is not null then
      if jsonb_typeof(answer_value) <> 'number' then
        raise exception 'invalid_game_answer';
      end if;
      selected_index := (answer_value #>> '{}')::integer;
      if selected_index < 0
         or selected_index >= jsonb_array_length(question -> 'options') then
        raise exception 'invalid_game_answer';
      end if;
      if selected_index = (question ->> 'answerIndex')::integer then
        correct_total := correct_total + 1;
      end if;
    end if;
    question_index := question_index + 1;
  end loop;

  reward_points := correct_total * target.points_per_correct;

  update public.universe_game_sessions
  set status = 'completed',
      answers = p_answers,
      correct_count = correct_total,
      points_awarded = reward_points,
      completed_at = p_completed_at
  where id = target.id;

  if reward_points > 0 then
    insert into public.player_point_events(
      player_id, points_delta, activity_type, reason, reference_key, season_id
    )
    values (
      target.player_id,
      reward_points,
      'universe_game',
      format('%s: %s/%s jawaban benar', target.game_title, correct_total, target.total_questions),
      'universe-game:' || target.id::text,
      target.season_id
    )
    on conflict (reference_key) do nothing;
  end if;

  return jsonb_build_object(
    'sessionId', target.id,
    'status', 'completed',
    'correctCount', correct_total,
    'totalQuestions', target.total_questions,
    'pointsAwarded', reward_points,
    'duplicate', false,
    'completedAt', p_completed_at
  );
end;
$function$;

revoke all on function public.complete_universe_game_session(uuid, uuid, jsonb, timestamptz)
  from public, anon, authenticated;
grant execute on function public.complete_universe_game_session(uuid, uuid, jsonb, timestamptz)
  to service_role;
