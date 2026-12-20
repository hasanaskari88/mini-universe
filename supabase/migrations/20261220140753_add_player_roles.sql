alter table public.game_profiles
  add column if not exists role text not null default 'player'
  check (role in ('player', 'admin'));

comment on column public.game_profiles.role is
  'Trusted application role. Players cannot modify this column; only project administrators may provision or change roles.';
