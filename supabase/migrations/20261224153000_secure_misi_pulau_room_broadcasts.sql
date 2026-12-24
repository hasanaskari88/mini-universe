-- Restrict client Broadcast writes for Misi Pulau.
-- Room chat, game_start, and room_changed are sent by trusted Edge Functions.
-- Presence remains governed by the separate room-presence policy.
drop policy if exists "room members can send room broadcasts" on realtime.messages;

drop policy if exists "room members can read own room metadata" on public.racing_rooms;
grant select on public.racing_rooms to authenticated;
create policy "room members can read own room metadata"
on public.racing_rooms
for select
to authenticated
using (
  exists (
    select 1
    from public.racing_room_players rp
    where rp.room_id = racing_rooms.id
      and rp.player_id = (select auth.uid())
  )
);


create policy "misi pulau players can send turn actions"
on realtime.messages
for insert
to authenticated
with check (
  extension = 'broadcast'
  and event = 'turn_action'
  and payload ->> 'type' = 'turn_action'
  and payload ->> 'actorId' = (select auth.uid())::text
  and payload ->> 'roomId' = split_part((select realtime.topic()), ':', 2)
  and (select realtime.topic()) like 'racing-room:%'
  and exists (
    select 1
    from public.racing_rooms r
    join public.racing_room_players rp on rp.room_id = r.id
    where r.id::text = split_part((select realtime.topic()), ':', 2)
      and r.game_slug = 'misi-pulau'
      and r.status = 'starting'
      and rp.player_id = (select auth.uid())
  )
);

create policy "misi pulau members can request state"
on realtime.messages
for insert
to authenticated
with check (
  extension = 'broadcast'
  and event = 'sync_request'
  and payload ->> 'type' = 'sync_request'
  and payload ->> 'requesterId' = (select auth.uid())::text
  and payload ->> 'roomId' = split_part((select realtime.topic()), ':', 2)
  and (select realtime.topic()) like 'racing-room:%'
  and exists (
    select 1
    from public.racing_rooms r
    join public.racing_room_players rp on rp.room_id = r.id
    where r.id::text = split_part((select realtime.topic()), ':', 2)
      and r.game_slug = 'misi-pulau'
      and r.status in ('starting', 'finished')
      and rp.player_id = (select auth.uid())
  )
);

create policy "misi pulau host can send game state"
on realtime.messages
for insert
to authenticated
with check (
  extension = 'broadcast'
  and event = 'state_sync'
  and payload ->> 'type' = 'state_sync'
  and payload ->> 'roomId' = split_part((select realtime.topic()), ':', 2)
  and payload ->> 'hostPlayerId' = (select auth.uid())::text
  and (select realtime.topic()) like 'racing-room:%'
  and exists (
    select 1
    from public.racing_rooms r
    join public.racing_room_players rp on rp.room_id = r.id
    where r.id::text = split_part((select realtime.topic()), ':', 2)
      and r.game_slug = 'misi-pulau'
      and r.status in ('starting', 'finished')
      and r.host_player_id = (select auth.uid())
      and rp.player_id = (select auth.uid())
  )
);
