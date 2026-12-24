-- Register the cooperative room game in the existing Universe catalog.
-- The game uses its dedicated room route; it does not use the standalone quiz session flow.
insert into public.universe_games (
  slug, title, description, launch_path, icon, is_active, sort_order, points_per_correct, question_pack
)
values (
  'misi-pulau',
  'Misi Pulau',
  'Petualangan kerja sama: kumpulkan artefak dan pecahkan tiga gerbang matematika bersama teman.',
  '/lounge?game=misi-pulau,
  '🏝️',
  true,
  30,
  0,
  '[{"prompt":"Misi Pulau dimainkan bersama dari Lounge.","options":["Masuk ke Lounge","Kembali"],"answerIndex":0,"explanation":"Pilih Misi Pulau pada daftar game room di Lounge."}]'::jsonb
)
on conflict (slug) do update
set title = excluded.title,
    description = excluded.description,
    launch_path = excluded.launch_path,
    icon = excluded.icon,
    is_active = true,
    sort_order = excluded.sort_order,
    points_per_correct = excluded.points_per_correct,
    question_pack = excluded.question_pack,
    updated_at = now();
