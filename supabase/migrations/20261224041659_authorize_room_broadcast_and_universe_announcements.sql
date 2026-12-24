-- Room members may publish ephemeral Broadcast events only on their own room topic.
-- Global announcements are readable by authenticated users; publishing remains server-only.
drop policy if exists "authenticated can read universe announcements" on realtime.messages;
create policy "authenticated can read universe announcements"
on realtime.messages
for select
to authenticated
using (
  (select realtime.topic()) = 'universe:announcements'
  and extension = 'broadcast'
);

drop policy if exists "room members can send room broadcasts" on realtime.messages;
create policy "room members can send room broadcasts"
on realtime.messages
for insert
to authenticated
with check (
  extension = 'broadcast'
  and (select realtime.topic()) ~ '^racing-room:[0-9a-f-]{36}$'
  and exists (
    select 1
    from public.racing_room_players rp
    where rp.room_id::text = split_part((select realtime.topic()), ':', 2)
      and rp.player_id = (select auth.uid())
  )
);
