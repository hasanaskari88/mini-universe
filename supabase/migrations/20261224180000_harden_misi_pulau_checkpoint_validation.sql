-- Tighten the single-row Misi Pulau checkpoint contract.
-- The client stores only five resume-critical fields; reject oversized or inconsistent payloads.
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
  artifacts jsonb;
  gates jsonb;
  saved_at timestamptz;
  checkpoint_status text;
begin
  if caller_id is null then raise exception 'authentication_required'; end if;
  if p_checkpoint is null or jsonb_typeof(p_checkpoint) <> 'object' then
    raise exception 'invalid_checkpoint';
  end if;
  if pg_column_size(p_checkpoint) > 512 then
    raise exception 'invalid_checkpoint_size';
  end if;
  if (select count(*) from jsonb_object_keys(p_checkpoint)) <> 5
     or exists (
       select 1 from jsonb_object_keys(p_checkpoint) k
       where k not in ('matchId','position','collectedArtifacts','openedGates','status')
     ) then
    raise exception 'invalid_checkpoint_shape';
  end if;
  if coalesce(p_checkpoint->>'matchId','') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then
    raise exception 'invalid_checkpoint_match';
  end if;
  match_value := (p_checkpoint->>'matchId')::uuid;
  pos := p_checkpoint->'position';
  if jsonb_typeof(pos) <> 'object' then
    raise exception 'invalid_checkpoint_position';
  end if;
  if (select count(*) from jsonb_object_keys(pos)) <> 2
     or length(coalesce(pos->>'x','')) <> 1
     or coalesce(pos->>'x','') !~ '^[0-5]'
     or length(coalesce(pos->>'y','')) <> 1
     or coalesce(pos->>'y','') !~ '^[0-5]' then
    raise exception 'invalid_checkpoint_position';
  end if;
  artifacts := coalesce(p_checkpoint->'collectedArtifacts', '[]'::jsonb);
  gates := coalesce(p_checkpoint->'openedGates', '[]'::jsonb);
  if jsonb_typeof(artifacts) <> 'array' then raise exception 'invalid_checkpoint_artifacts'; end if;
  if jsonb_array_length(artifacts) > 3
     or exists (select 1 from jsonb_array_elements_text(artifacts) v where v not in ('bintang','kompas','mutiara'))
     or jsonb_array_length(artifacts) <> (select count(distinct v) from jsonb_array_elements_text(artifacts) v) then
    raise exception 'invalid_checkpoint_artifacts';
  end if;
  if jsonb_typeof(gates) <> 'array' then raise exception 'invalid_checkpoint_gates'; end if;
  if jsonb_array_length(gates) > 3
     or exists (select 1 from jsonb_array_elements_text(gates) v where v not in ('gerbang-1','gerbang-2','gerbang-3'))
     or jsonb_array_length(gates) <> (select count(distinct v) from jsonb_array_elements_text(gates) v) then
    raise exception 'invalid_checkpoint_gates';
  end if;
  checkpoint_status := coalesce(p_checkpoint->>'status','');
  if checkpoint_status not in ('playing','won') then raise exception 'invalid_checkpoint_status'; end if;
  if checkpoint_status = 'won'
     and (pos->>'x' <> '2' or pos->>'y' <> '2' or jsonb_array_length(artifacts) <> 3) then
    raise exception 'invalid_checkpoint_victory';
  end if;
  if checkpoint_status = 'playing'
     and pos->>'x' = '2' and pos->>'y' = '2' and jsonb_array_length(artifacts) = 3 then
    raise exception 'invalid_checkpoint_finish_state';
  end if;
  if not exists (select 1 from public.game_profiles where id = caller_id and role in ('player','admin')) then
    raise exception 'player_profile_required';
  end if;

  insert into public.misi_pulau_progress(player_id, match_id, checkpoint, updated_at)
  values (caller_id, match_value, p_checkpoint, now())
  on conflict (player_id) do update
    set match_id = excluded.match_id,
        checkpoint = excluded.checkpoint,
        updated_at = excluded.updated_at
  returning updated_at into saved_at;

  return jsonb_build_object('saved',true,'updatedAt',saved_at);
end;
$function$;

revoke all on function public.save_misi_pulau_checkpoint(jsonb) from public, anon;
grant execute on function public.save_misi_pulau_checkpoint(jsonb) to authenticated;

     or coalesce(pos->>'y','') !~ '^[0-5]
  artifacts := coalesce(p_checkpoint->'collectedArtifacts', '[]'::jsonb);
  gates := coalesce(p_checkpoint->'openedGates', '[]'::jsonb);
  if jsonb_typeof(artifacts) <> 'array' then raise exception 'invalid_checkpoint_artifacts'; end if;
  if jsonb_array_length(artifacts) > 3
     or exists (select 1 from jsonb_array_elements_text(artifacts) v where v not in ('bintang','kompas','mutiara'))
     or jsonb_array_length(artifacts) <> (select count(distinct v) from jsonb_array_elements_text(artifacts) v) then
    raise exception 'invalid_checkpoint_artifacts';
  end if;
  if jsonb_typeof(gates) <> 'array' then raise exception 'invalid_checkpoint_gates'; end if;
  if jsonb_array_length(gates) > 3
     or exists (select 1 from jsonb_array_elements_text(gates) v where v not in ('gerbang-1','gerbang-2','gerbang-3'))
     or jsonb_array_length(gates) <> (select count(distinct v) from jsonb_array_elements_text(gates) v) then
    raise exception 'invalid_checkpoint_gates';
  end if;
  checkpoint_status := coalesce(p_checkpoint->>'status','');
  if checkpoint_status not in ('playing','won') then raise exception 'invalid_checkpoint_status'; end if;
  if checkpoint_status = 'won'
     and (pos->>'x' <> '2' or pos->>'y' <> '2' or jsonb_array_length(artifacts) <> 3) then
    raise exception 'invalid_checkpoint_victory';
  end if;
  if checkpoint_status = 'playing'
     and pos->>'x' = '2' and pos->>'y' = '2' and jsonb_array_length(artifacts) = 3 then
    raise exception 'invalid_checkpoint_finish_state';
  end if;
  if not exists (select 1 from public.game_profiles where id = caller_id and role in ('player','admin')) then
    raise exception 'player_profile_required';
  end if;

  insert into public.misi_pulau_progress(player_id, match_id, checkpoint, updated_at)
  values (caller_id, match_value, p_checkpoint, now())
  on conflict (player_id) do update
    set match_id = excluded.match_id,
        checkpoint = excluded.checkpoint,
        updated_at = excluded.updated_at
  returning updated_at into saved_at;

  return jsonb_build_object('saved',true,'updatedAt',saved_at);
end;
$function$;

revoke all on function public.save_misi_pulau_checkpoint(jsonb) from public, anon;
grant execute on function public.save_misi_pulau_checkpoint(jsonb) to authenticated;
 then
    raise exception 'invalid_checkpoint_position';
  end if;
  artifacts := coalesce(p_checkpoint->'collectedArtifacts', '[]'::jsonb);
  gates := coalesce(p_checkpoint->'openedGates', '[]'::jsonb);
  if jsonb_typeof(artifacts) <> 'array' then raise exception 'invalid_checkpoint_artifacts'; end if;
  if jsonb_array_length(artifacts) > 3
     or exists (select 1 from jsonb_array_elements_text(artifacts) v where v not in ('bintang','kompas','mutiara'))
     or jsonb_array_length(artifacts) <> (select count(distinct v) from jsonb_array_elements_text(artifacts) v) then
    raise exception 'invalid_checkpoint_artifacts';
  end if;
  if jsonb_typeof(gates) <> 'array' then raise exception 'invalid_checkpoint_gates'; end if;
  if jsonb_array_length(gates) > 3
     or exists (select 1 from jsonb_array_elements_text(gates) v where v not in ('gerbang-1','gerbang-2','gerbang-3'))
     or jsonb_array_length(gates) <> (select count(distinct v) from jsonb_array_elements_text(gates) v) then
    raise exception 'invalid_checkpoint_gates';
  end if;
  checkpoint_status := coalesce(p_checkpoint->>'status','');
  if checkpoint_status not in ('playing','won') then raise exception 'invalid_checkpoint_status'; end if;
  if checkpoint_status = 'won'
     and (pos->>'x' <> '2' or pos->>'y' <> '2' or jsonb_array_length(artifacts) <> 3) then
    raise exception 'invalid_checkpoint_victory';
  end if;
  if checkpoint_status = 'playing'
     and pos->>'x' = '2' and pos->>'y' = '2' and jsonb_array_length(artifacts) = 3 then
    raise exception 'invalid_checkpoint_finish_state';
  end if;
  if not exists (select 1 from public.game_profiles where id = caller_id and role in ('player','admin')) then
    raise exception 'player_profile_required';
  end if;

  insert into public.misi_pulau_progress(player_id, match_id, checkpoint, updated_at)
  values (caller_id, match_value, p_checkpoint, now())
  on conflict (player_id) do update
    set match_id = excluded.match_id,
        checkpoint = excluded.checkpoint,
        updated_at = excluded.updated_at
  returning updated_at into saved_at;

  return jsonb_build_object('saved',true,'updatedAt',saved_at);
end;
$function$;

revoke all on function public.save_misi_pulau_checkpoint(jsonb) from public, anon;
grant execute on function public.save_misi_pulau_checkpoint(jsonb) to authenticated;
