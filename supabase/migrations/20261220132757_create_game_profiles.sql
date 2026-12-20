create table public.game_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  display_name text not null,
  avatar_key text not null default 'explorer-01',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint game_profiles_username_format check (
    username = lower(username)
    and char_length(username) between 3 and 20
    and username ~ '^[a-z0-9_]+$'
  ),
  constraint game_profiles_display_name_length check (
    char_length(display_name) between 1 and 40
  )
);

alter table public.game_profiles enable row level security;

grant select, insert, update on public.game_profiles to authenticated;

create policy "Players can view their own profile"
on public.game_profiles
for select
to authenticated
using ((select auth.uid()) = id);

create policy "Players can create their own profile"
on public.game_profiles
for insert
to authenticated
with check ((select auth.uid()) = id);

create policy "Players can update their own profile"
on public.game_profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);
