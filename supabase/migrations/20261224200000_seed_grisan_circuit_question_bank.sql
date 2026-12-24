-- Seed and connect a private, administrator-managed arithmetic bank for Grisan Circuit.
-- The racing Edge Function snapshots five random questions per attempt; answer keys remain server-side.
insert into public.universe_games (
  slug,title,description,launch_path,icon,is_active,sort_order,points_per_correct,question_pack
) values (
  'grisan-circuit',
  'Grisan Circuit',
  'Balapan edukatif dengan soal perkalian dan pembagian acak.',
  '/games/grisan-circuit',
  '🏎️',
  false,
  10,
  10,
  '[
    {"prompt":"Berapakah hasil 7 × 8?","options":["54","56","63","64"],"answerIndex":1,"explanation":"7 × 8 = 56."},
    {"prompt":"Berapakah hasil 54 ÷ 6?","options":["7","8","9","10"],"answerIndex":2,"explanation":"54 ÷ 6 = 9."},
    {"prompt":"Berapakah hasil 9 × 9?","options":["72","79","81","90"],"answerIndex":2,"explanation":"9 × 9 = 81."},
    {"prompt":"Berapakah hasil 72 ÷ 8?","options":["7","8","9","10"],"answerIndex":2,"explanation":"72 ÷ 8 = 9."},
    {"prompt":"Berapakah hasil 10 × 7?","options":["60","70","80","90"],"answerIndex":1,"explanation":"10 × 7 = 70."},
    {"prompt":"Berapakah hasil 8 × 6?","options":["42","46","48","56"],"answerIndex":2,"explanation":"8 × 6 = 48."},
    {"prompt":"Berapakah hasil 63 ÷ 7?","options":["7","8","9","10"],"answerIndex":2,"explanation":"63 ÷ 7 = 9."},
    {"prompt":"Berapakah hasil 6 × 9?","options":["45","48","54","56"],"answerIndex":2,"explanation":"6 × 9 = 54."},
    {"prompt":"Berapakah hasil 80 ÷ 10?","options":["6","7","8","9"],"answerIndex":2,"explanation":"80 ÷ 10 = 8."},
    {"prompt":"Berapakah hasil 7 × 7?","options":["42","47","49","56"],"answerIndex":2,"explanation":"7 × 7 = 49."},
    {"prompt":"Berapakah hasil 96 ÷ 8?","options":["10","11","12","13"],"answerIndex":2,"explanation":"96 ÷ 8 = 12."},
    {"prompt":"Berapakah hasil 8 × 8?","options":["56","62","64","72"],"answerIndex":2,"explanation":"8 × 8 = 64."},
    {"prompt":"Berapakah hasil 90 ÷ 9?","options":["8","9","10","11"],"answerIndex":2,"explanation":"90 ÷ 9 = 10."},
    {"prompt":"Berapakah hasil 6 × 7?","options":["36","40","42","48"],"answerIndex":2,"explanation":"6 × 7 = 42."},
    {"prompt":"Berapakah hasil 100 ÷ 10?","options":["8","9","10","12"],"answerIndex":2,"explanation":"100 ÷ 10 = 10."},
    {"prompt":"Berapakah hasil 9 × 6?","options":["45","48","54","63"],"answerIndex":2,"explanation":"9 × 6 = 54."},
    {"prompt":"Berapakah hasil 84 ÷ 7?","options":["10","11","12","13"],"answerIndex":2,"explanation":"84 ÷ 7 = 12."},
    {"prompt":"Berapakah hasil 5 × 8?","options":["35","40","45","50"],"answerIndex":1,"explanation":"5 × 8 = 40."},
    {"prompt":"Berapakah hasil 81 ÷ 9?","options":["7","8","9","10"],"answerIndex":2,"explanation":"81 ÷ 9 = 9."},
    {"prompt":"Berapakah hasil 4 × 9?","options":["32","34","36","40"],"answerIndex":2,"explanation":"4 × 9 = 36."}
  ]'::jsonb
)
on conflict (slug) do update set
  description = excluded.description,
  launch_path = excluded.launch_path,
  icon = excluded.icon,
  is_active = true,
  question_pack = case
    when jsonb_typeof(public.universe_games.question_pack) = 'array'
     and jsonb_array_length(public.universe_games.question_pack) >= 5
    then public.universe_games.question_pack
    else excluded.question_pack
  end,
  updated_at = now();
