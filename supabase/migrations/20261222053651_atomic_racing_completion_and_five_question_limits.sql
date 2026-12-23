-- Keep the five-question game result and its point ledger in one transaction.
create or replace function public.complete_racing_attempt(
  p_attempt_id uuid, p_player_id uuid, p_expected_round smallint,
  p_correct_count smallint, p_boost smallint, p_completed_at timestamptz default now()
)
returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
declare target public.racing_attempts%rowtype; reward_points integer;
begin
  select * into target from public.racing_attempts
  where id = p_attempt_id and player_id = p_player_id for update;
  if not found or target.status <> 'active' or target.current_round <> p_expected_round then return false; end if;
  if p_expected_round <> 5 or p_correct_count < 0 or p_correct_count > 5 or p_boost < 0 or p_boost > 100 then
    raise exception 'invalid_racing_result';
  end if;
  reward_points := p_correct_count * 10 + floor(p_boost::numeric / 10)::integer;
  update public.racing_attempts set correct_count=p_correct_count, boost=p_boost,
    status='completed', completed_at=p_completed_at, updated_at=p_completed_at where id=p_attempt_id;
  if reward_points > 0 then
    insert into public.player_point_events(player_id,points_delta,activity_type,reason,reference_key)
    values (p_player_id,reward_points,'grisan_racing',
      format('Grisan Circuit: %s/5 jawaban benar',p_correct_count),'racing:'||p_attempt_id::text)
    on conflict (reference_key) do nothing;
  end if;
  return true;
end;
$$;
revoke all on function public.complete_racing_attempt(uuid,uuid,smallint,smallint,smallint,timestamptz) from public,anon,authenticated;
grant execute on function public.complete_racing_attempt(uuid,uuid,smallint,smallint,smallint,timestamptz) to service_role;
alter table public.racing_attempts
  drop constraint if exists racing_attempts_current_round_check,
  drop constraint if exists racing_attempts_correct_count_check;
alter table public.racing_attempts
  add constraint racing_attempts_current_round_check check (current_round between 1 and 5),
  add constraint racing_attempts_correct_count_check check (correct_count between 0 and 5);
