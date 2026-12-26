-- Keep the active cooperative match identifier on the shared room.
-- This is one write per match and lets room members resume after a missed Broadcast.
alter table public.racing_rooms
  add column if not exists active_match_id uuid;
