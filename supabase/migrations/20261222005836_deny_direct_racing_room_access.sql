create policy "rooms are managed only by server functions" on public.racing_rooms
  for all to authenticated using (false) with check (false);
