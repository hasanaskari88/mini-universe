-- Simplify room starts: remove the separate qualification gate from the normal room flow.
-- Preserve all historical qualification attempts; only change active waiting rooms and future defaults.
alter table public.racing_rooms
  alter column grid_mode set default 'random';

update public.racing_rooms
set grid_mode = 'random', updated_at = now()
where status = 'waiting'
  and expires_at > now()
  and grid_mode <> 'random';

comment on column public.racing_rooms.grid_mode is
  'Legacy-compatible grid strategy; new and active waiting rooms use random so room starts do not require a separate qualification.';
