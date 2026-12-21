-- Private server-managed attempts for Grisan Racing.
create table public.racing_attempts (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.game_profiles(id) on delete cascade,
  current_round smallint not null default 1 check (current_round between 1 and 9),
  correct_count smallint not null default 0 check (correct_count between 0 and 8),
  boost smallint not null default 0 check (boost between 0 and 100),
  question jsonb not null,
  status text not null default 'active' check (status in ('active','completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);
create index racing_attempts_player_created_idx on public.racing_attempts(player_id, created_at desc);
alter table public.racing_attempts enable row level security;
revoke all on public.racing_attempts from anon, authenticated;
grant all on public.racing_attempts to service_role;
comment on table public.racing_attempts is 'Private server-managed state for Grisan Racing. Never exposed to browser clients.';
