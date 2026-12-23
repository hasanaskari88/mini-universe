alter table public.racing_attempts
  add column if not exists question_started_at timestamptz not null default now();

-- Existing active attempts have no expiry in the previous implementation.
-- Close them as abandoned, preserving their rows and history before enforcing one active run per player.
update public.racing_attempts
set status = 'failed',
    completed_at = coalesce(completed_at, now()),
    updated_at = now()
where status = 'active';

create unique index if not exists racing_attempts_one_active_per_player_idx
  on public.racing_attempts(player_id)
  where status = 'active';
