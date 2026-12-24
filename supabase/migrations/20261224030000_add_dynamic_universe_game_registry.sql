-- Generic, server-authoritative registry and session ledger for standalone Universe games.
create table if not exists public.universe_games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(btrim(title)) between 2 and 80),
  description text not null default '' check (char_length(description) <= 240),
  launch_path text not null check (launch_path like '/games/%'),
  icon text not null default '🎮' check (char_length(icon) <= 12),
  is_active boolean not null default true,
  sort_order integer not null default 100,
  points_per_correct smallint not null default 10 check (points_per_correct between 0 and 100),
  question_pack jsonb not null check (
    jsonb_typeof(question_pack) = 'array'
    and jsonb_array_length(question_pack) between 1 and 20
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.universe_game_sessions (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.universe_games(id) on delete restrict,
  game_slug text not null,
  game_title text not null,
  player_id uuid not null references public.game_profiles(id) on delete cascade,
  season_id uuid not null references public.universe_seasons(id) on delete restrict,
  question_snapshot jsonb not null check (jsonb_typeof(question_snapshot) = 'array'),
  points_per_correct smallint not null check (points_per_correct between 0 and 100),
  status text not null default 'active' check (status in ('active','completed','expired','abandoned')),
  total_questions smallint not null check (total_questions between 1 and 20),
  answers jsonb,
  correct_count smallint,
  points_awarded integer not null default 0 check (points_awarded >= 0),
  started_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '2 hours'),
  completed_at timestamptz,
  constraint universe_game_sessions_answers_shape check (answers is null or jsonb_typeof(answers) = 'array')
);

create index if not exists universe_game_sessions_player_history_idx
  on public.universe_game_sessions(player_id, started_at desc);
create index if not exists universe_game_sessions_season_game_idx
  on public.universe_game_sessions(season_id, game_id, status);

alter table public.universe_games enable row level security;
alter table public.universe_game_sessions enable row level security;
revoke all on public.universe_games from anon, authenticated;
revoke all on public.universe_game_sessions from anon, authenticated;
grant select, insert, update, delete on public.universe_games to service_role;
grant select, insert, update, delete on public.universe_game_sessions to service_role;

create or replace function public.complete_universe_game_session(
  p_session_id uuid,
  p_player_id uuid,
  p_answers jsonb,
  p_completed_at timestamptz default now()
) returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  target public.universe_game_sessions%rowtype;
  question jsonb;
  answer_value jsonb;
  selected_index integer;
  correct_total integer := 0;
  question_index integer := 0;
  reward_points integer := 0;
begin
  select * into target
  from public.universe_game_sessions
  where id = p_session_id and player_id = p_player_id
  for update;

  if not found then
    raise exception 'game_session_not_found';
  end if;

  if target.status = 'completed' then
    return jsonb_build_object(
      'sessionId', target.id,
      'status', target.status,
      'correctCount', target.correct_count,
      'totalQuestions', target.total_questions,
      'pointsAwarded', target.points_awarded,
      'completedAt', target.completed_at
    );
  end if;

  if target.status <> 'active' or target.expires_at <= p_completed_at then
    raise exception 'game_session_not_active';
  end if;

  if jsonb_typeof(p_answers) <> 'array'
     or jsonb_array_length(p_answers) <> target.total_questions then
    raise exception 'invalid_game_answers';
  end if;

  for question in
    select value from jsonb_array_elements(target.question_snapshot) as items(value)
  loop
    answer_value := p_answers -> question_index;
    if jsonb_typeof(answer_value) <> 'number' then
      raise exception 'invalid_game_answer';
    end if;
    selected_index := (answer_value #>> '{}')::integer;
    if selected_index < 0
       or selected_index >= jsonb_array_length(question -> 'options') then
      raise exception 'invalid_game_answer';
    end if;
    if selected_index = (question ->> 'answerIndex')::integer then
      correct_total := correct_total + 1;
    end if;
    question_index := question_index + 1;
  end loop;

  reward_points := correct_total * target.points_per_correct;

  update public.universe_game_sessions
  set status = 'completed',
      answers = p_answers,
      correct_count = correct_total,
      points_awarded = reward_points,
      completed_at = p_completed_at
  where id = target.id;

  if reward_points > 0 then
    insert into public.player_point_events(
      player_id, points_delta, activity_type, reason, reference_key, season_id
    )
    values (
      target.player_id,
      reward_points,
      'universe_game',
      format('%s: %s/%s jawaban benar', target.game_title, correct_total, target.total_questions),
      'universe-game:' || target.id::text,
      target.season_id
    )
    on conflict (reference_key) do nothing;
  end if;

  return jsonb_build_object(
    'sessionId', target.id,
    'status', 'completed',
    'correctCount', correct_total,
    'totalQuestions', target.total_questions,
    'pointsAwarded', reward_points,
    'completedAt', p_completed_at
  );
end;
$function$;

revoke all on function public.complete_universe_game_session(uuid, uuid, jsonb, timestamptz) from public, anon, authenticated;
grant execute on function public.complete_universe_game_session(uuid, uuid, jsonb, timestamptz) to service_role;

insert into public.universe_games
  (slug,title,description,launch_path,icon,sort_order,points_per_correct,question_pack)
values
(
  'dikejar-macan',
  'Dikejar Macan',
  'Berlari sambil menjawab soal perkalian dan pembagian dasar.',
  '/games/dikejar-macan.html',
  '🐯',
  10,
  10,
  '[
    {"prompt":"Di hutan ada 7 pohon mangga. Setiap pohon menghasilkan 8 buah. Berapa jumlah seluruh mangga?","options":["54 buah","56 buah","63 buah","64 buah"],"answerIndex":1,"explanation":"7 × 8 = 56. Jadi, jumlah seluruh mangga adalah 56 buah."},
    {"prompt":"Ada 54 pensil yang dibagikan sama banyak ke dalam 6 kotak. Berapa pensil di setiap kotak?","options":["8 pensil","9 pensil","10 pensil","11 pensil"],"answerIndex":1,"explanation":"54 ÷ 6 = 9. Setiap kotak berisi 9 pensil."},
    {"prompt":"Berapakah hasil dari perkalian 9 × 9?","options":["72","79","81","90"],"answerIndex":2,"explanation":"9 × 9 = 81."},
    {"prompt":"Sebanyak 72 jeruk dibagikan sama rata kepada 8 anak. Berapa jeruk yang diterima setiap anak?","options":["7 jeruk","8 jeruk","9 jeruk","10 jeruk"],"answerIndex":2,"explanation":"72 ÷ 8 = 9. Setiap anak menerima 9 jeruk."},
    {"prompt":"Ada 10 rak. Setiap rak berisi 7 buku cerita. Berapa jumlah seluruh buku?","options":["60 buku","70 buku","80 buku","90 buku"],"answerIndex":1,"explanation":"10 × 7 = 70. Jadi, jumlah seluruh buku adalah 70 buah."}
  ]'::jsonb
),
(
  'charlie-sirkus-3d',
  'Charlie Sirkus 3D',
  'Pertunjukan 3D dengan tantangan perkalian dan pembagian dasar.',
  '/games/sirkus-3d.html',
  '🎪',
  20,
  10,
  '[
    {"prompt":"Di arena sirkus ada 8 kotak. Setiap kotak berisi 7 bola sulap. Berapa jumlah seluruh bola?","options":["48","54","56","64"],"answerIndex":2,"explanation":"8 × 7 = 56. Jadi, ada 56 bola sulap."},
    {"prompt":"Sebanyak 54 tiket dibagikan sama rata kepada 9 kelompok. Berapa tiket untuk setiap kelompok?","options":["5 tiket","6 tiket","7 tiket","8 tiket"],"answerIndex":1,"explanation":"54 ÷ 9 = 6. Setiap kelompok mendapat 6 tiket."},
    {"prompt":"Berapakah hasil dari perkalian 9 × 8?","options":["64","70","72","81"],"answerIndex":2,"explanation":"9 × 8 = 72."},
    {"prompt":"Ada 63 bintang hadiah yang dibagikan sama rata ke dalam 7 kantong. Berapa bintang di setiap kantong?","options":["7 bintang","8 bintang","9 bintang","10 bintang"],"answerIndex":2,"explanation":"63 ÷ 7 = 9. Setiap kantong berisi 9 bintang."},
    {"prompt":"Sepuluh kelompok masing-masing mendapat 10 bendera kecil. Berapa jumlah seluruh bendera?","options":["80","90","100","110"],"answerIndex":2,"explanation":"10 × 10 = 100. Jadi, jumlah seluruh bendera adalah 100."}
  ]'::jsonb
)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  launch_path = excluded.launch_path,
  icon = excluded.icon,
  sort_order = excluded.sort_order,
  points_per_correct = excluded.points_per_correct,
  question_pack = excluded.question_pack,
  updated_at = now();
