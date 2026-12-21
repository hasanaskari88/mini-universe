-- Remove inherited anonymous Data API access from player class and points tables.
revoke all on public.game_classes from anon;
grant select on public.game_classes to authenticated;
revoke all on public.player_point_events from anon;
grant select on public.player_point_events to authenticated;
