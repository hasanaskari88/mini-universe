-- Add school-aware class groups and append-only player point history.
create table public.game_classes (
  id uuid primary key default gen_random_uuid(),
  school_name text not null default 'Sekolah Utama',
  name text not null,
  created_at timestamptz not null default now(),
  constraint game_classes_school_name_length check (char_length(trim(school_name)) between 2 and 80),
  constraint game_classes_name_length check (char_length(trim(name)) between 1 and 40),
  constraint game_classes_school_name_name_key unique (school_name, name)
);
alter table public.game_profiles
  add column class_id uuid null references public.game_classes(id) on delete set null;
create index game_profiles_class_id_idx on public.game_profiles(class_id);
alter table public.game_classes enable row level security;
create policy "Authenticated users can view classes"
  on public.game_classes for select to authenticated using (true);
grant select on public.game_classes to authenticated;
revoke insert, update, delete, truncate, references, trigger on public.game_classes from anon, authenticated;
create table public.player_point_events (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.game_profiles(id) on delete cascade,
  points_delta integer not null check (points_delta <> 0),
  activity_type text not null,
  reason text not null,
  reference_key text unique,
  created_at timestamptz not null default now(),
  constraint player_point_events_activity_length check (char_length(trim(activity_type)) between 1 and 40),
  constraint player_point_events_reason_length check (char_length(trim(reason)) between 1 and 160)
);
create index player_point_events_player_created_idx on public.player_point_events(player_id, created_at desc);
alter table public.player_point_events enable row level security;
create policy "Players can view their own point history"
  on public.player_point_events for select to authenticated using ((select auth.uid()) = player_id);
grant select on public.player_point_events to authenticated;
revoke insert, update, delete, truncate, references, trigger on public.player_point_events from anon, authenticated;
comment on table public.game_classes is 'Class groups for player assignment and future class/school leaderboards.';
comment on column public.game_classes.school_name is 'School label; supports future multi-school rankings.';
comment on table public.player_point_events is 'Append-only points history; server-side game logic writes events, never browser clients.';
comment on column public.player_point_events.reference_key is 'Optional idempotency key to prevent duplicate reward entries.';
