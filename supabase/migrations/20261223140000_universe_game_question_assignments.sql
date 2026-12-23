-- Version 1: administrator-controlled package selection for each Universe game.
-- Per-game selection of a synced question package. The question payload remains private.
create table if not exists public.universe_game_question_assignments (
  game_id text primary key check (game_id ~ '^[a-z0-9-]{2,50}$'),
  package_id uuid not null references public.universe_question_packages(id) on delete restrict,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists universe_game_question_assignments_package_idx
  on public.universe_game_question_assignments (package_id);

alter table public.universe_game_question_assignments enable row level security;
revoke all on table public.universe_game_question_assignments from public, anon, authenticated;
grant all on table public.universe_game_question_assignments to service_role;
