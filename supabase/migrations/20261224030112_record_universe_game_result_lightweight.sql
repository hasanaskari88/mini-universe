-- Lightweight one-call result recording for casual Universe games.
-- Gameplay and answer feedback run in the browser; this RPC stores only the final summary.
create or replace function public.record_universe_game_result(
  p_game_slug text,
  p_run_id uuid,
  p_points integer,
  p_score integer default 0,
  p_correct_count integer default 0,
  p_total_questions integer default 0
) returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  caller_id uuid := auth.uid();
  game_title text;
  active_season_id uuid;
  safe_points integer := greatest(0, least(coalesce(p_points, 0), 5000));
  safe_score integer := greatest(0, least(coalesce(p_score, 0), 1000000));
  safe_correct integer := greatest(0, least(coalesce(p_correct_count, 0), 100));
  safe_total integer := greatest(0, least(coalesce(p_total_questions, 0), 100));
  event_key text;
  saved_event public.player_point_events%rowtype;
begin
  if caller_id is null then raise exception 'authentication_required'; end if;
  if p_run_id is null or p_game_slug is null or p_game_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
    raise exception 'invalid_game_result';
  end if;
  if safe_correct > safe_total then safe_correct := safe_total; end if;
  if not exists (select 1 from public.game_profiles where id=caller_id and role in ('player','admin')) then
    raise exception 'player_profile_required';
  end if;
  select title into game_title from public.universe_games where slug=p_game_slug and is_active=true;
  if game_title is null then raise exception 'game_not_available'; end if;
  select id into active_season_id from public.universe_seasons where status='active' limit 1;
  if active_season_id is null then raise exception 'active_season_required'; end if;

  event_key := 'universe-game:' || caller_id::text || ':' || p_run_id::text;
  insert into public.player_point_events(player_id,points_delta,activity_type,reason,reference_key,season_id)
  values(caller_id,safe_points,'universe_game',
    format('%s: skor %s, benar %s/%s',game_title,safe_score,safe_correct,safe_total),
    event_key,active_season_id)
  on conflict(reference_key) do nothing;

  select * into saved_event from public.player_point_events where reference_key=event_key;
  return jsonb_build_object(
    'ok',true,'duplicate',saved_event.season_id <> active_season_id,
    'pointsAwarded',saved_event.points_delta,'activityId',saved_event.id,'seasonId',saved_event.season_id
  );
end;
$function$;
revoke all on function public.record_universe_game_result(text,uuid,integer,integer,integer,integer) from public,anon;
grant execute on function public.record_universe_game_result(text,uuid,integer,integer,integer,integer) to authenticated;
