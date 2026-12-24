-- Allow only current room members to publish low-frequency online presence.
-- Existing SELECT policy already limits private room-topic subscriptions to members.
CREATE POLICY "room members can track room presence"
ON realtime.messages
FOR INSERT
TO authenticated
WITH CHECK (
  realtime.messages.extension = 'presence'
  AND realtime.topic() LIKE 'racing-room:%'
  AND EXISTS (
    SELECT 1
    FROM public.racing_room_players AS rp
    WHERE rp.room_id::text = split_part(realtime.topic(), ':', 2)
      AND rp.player_id = (SELECT auth.uid())
  )
);
