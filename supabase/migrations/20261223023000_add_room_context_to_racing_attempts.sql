-- Add room context to the existing attempt ledger; preserve all prior rows as solo practice.
alter table public.racing_attempts
  add column if not exists room_id uuid references public.racing_rooms(id) on delete set null,
  add column if not exists attempt_type text not null default 'practice',
  add column if not exists grid_position smallint,
  add column if not exists elapsed_ms bigint;

alter table public.racing_attempts
  drop constraint if exists racing_attempts_attempt_type_check,
  drop constraint if exists racing_attempts_grid_position_check,
  drop constraint if exists racing_attempts_elapsed_ms_check;

alter table public.racing_attempts
  add constraint racing_attempts_attempt_type_check
    check (attempt_type in ('practice', 'qualification', 'race')),
  add constraint racing_attempts_grid_position_check
    check (grid_position is null or grid_position between 1 and 15),
  add constraint racing_attempts_elapsed_ms_check
    check (elapsed_ms is null or elapsed_ms >= 0);

create index if not exists racing_attempts_room_type_idx
  on public.racing_attempts(room_id, attempt_type, status)
  where room_id is not null;

-- One qualification and one official race per player per room.
-- Failed qualification is still consumed: the qualification is free and one-time.
create unique index if not exists racing_attempts_one_room_attempt_per_type_idx
  on public.racing_attempts(room_id, player_id, attempt_type)
  where room_id is not null;
