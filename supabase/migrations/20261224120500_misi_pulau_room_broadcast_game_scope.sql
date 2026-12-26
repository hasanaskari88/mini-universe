-- Recreate the Misi Pulau room broadcast policy after game_slug exists.
-- The policy was originally bundled with the free-roam records migration,
-- which runs before the game-aware room column on a clean database reset.
drop policy if exists "misi pulau players can send own realtime updates" on realtime.messages;

create policy "misi pulau players can send own realtime updates"
on realtime.messages
for insert
to authenticated
with check (
  realtime.messages.extension = 'broadcast'
  and (select realtime.topic()) ~ '^racing-room:[0-9a-f-]{36}$'
  and payload ->> 'roomId' = split_part((select realtime.topic()), ':', 2)
  and payload ->> 'playerId' = (select auth.uid())::text
  and (
    (
      event = 'player_move'
      and payload ->> 'type' = 'player_move'
      and exists (
        select 1 from public.racing_rooms r
        join public.racing_room_players rp on rp.room_id = r.id
        where r.id::text = split_part((select realtime.topic()), ':', 2)
          and r.game_slug = 'misi-pulau'
          and r.status = 'starting'
          and rp.player_id = (select auth.uid())
      )
    )
    or
    (
      event = 'player_finished'
      and payload ->> 'type' = 'player_finished'
      and exists (
        select 1 from public.racing_rooms r
        join public.racing_room_players rp on rp.room_id = r.id
        where r.id::text = split_part((select realtime.topic()), ':', 2)
          and r.game_slug = 'misi-pulau'
          and r.status in ('starting', 'finished')
          and rp.player_id = (select auth.uid())
      )
    )
  )
);
