-- Grisan Universe question-bank integration foundation, version 1.
-- Private, server-only cache for the TKA partner question bank.
create table if not exists public.universe_question_packages (
  id uuid primary key default gen_random_uuid(),
  source_key text not null default 'tka-platform',
  source_package_id uuid not null,
  title text not null,
  subtest text,
  description text,
  activity_type text,
  target_mode text,
  show_results boolean,
  source_published_at timestamptz,
  content_hash text not null,
  is_active boolean not null default true,
  synced_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (source_key, source_package_id)
);

create table if not exists public.universe_questions (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.universe_question_packages(id) on delete cascade,
  source_question_id uuid not null,
  question_type text,
  sort_order integer not null default 0,
  payload jsonb not null,
  content_hash text not null,
  is_active boolean not null default true,
  synced_at timestamptz not null default now(),
  unique (package_id, source_question_id)
);

create table if not exists public.universe_question_sync_runs (
  id uuid primary key default gen_random_uuid(),
  source_key text not null default 'tka-platform',
  status text not null check (status in ('success', 'failed')),
  package_count integer not null default 0,
  question_count integer not null default 0,
  content_hash text,
  message text,
  started_at timestamptz not null default now(),
  finished_at timestamptz not null default now()
);

create index if not exists universe_question_packages_active_idx
  on public.universe_question_packages (is_active, title);
create index if not exists universe_questions_package_active_order_idx
  on public.universe_questions (package_id, is_active, sort_order);
create index if not exists universe_question_sync_runs_recent_idx
  on public.universe_question_sync_runs (source_key, finished_at desc);

alter table public.universe_question_packages enable row level security;
alter table public.universe_questions enable row level security;
alter table public.universe_question_sync_runs enable row level security;

revoke all on table public.universe_question_packages from public, anon, authenticated;
revoke all on table public.universe_questions from public, anon, authenticated;
revoke all on table public.universe_question_sync_runs from public, anon, authenticated;
grant all on table public.universe_question_packages to service_role;
grant all on table public.universe_questions to service_role;
grant all on table public.universe_question_sync_runs to service_role;

create or replace function public.sync_universe_question_snapshot(
  p_packages jsonb,
  p_content_hash text
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_package jsonb;
  v_question jsonb;
  v_package_id uuid;
  v_package_count integer := 0;
  v_question_count integer := 0;
  v_package_questions integer;
  v_package_hash text;
begin
  if p_packages is null or jsonb_typeof(p_packages) <> 'array' then
    raise exception 'Snapshot paket harus berupa array';
  end if;
  if jsonb_array_length(p_packages) < 1 then
    raise exception 'Snapshot tidak boleh mengosongkan seluruh bank soal';
  end if;
  if jsonb_array_length(p_packages) > 100 then
    raise exception 'Jumlah paket melebihi batas sinkronisasi';
  end if;
  if coalesce(length(p_content_hash), 0) < 32 then
    raise exception 'Checksum snapshot tidak valid';
  end if;

  update public.universe_question_packages
    set is_active = false, synced_at = now()
    where source_key = 'tka-platform';
  update public.universe_questions q
    set is_active = false, synced_at = now()
    from public.universe_question_packages p
    where q.package_id = p.id and p.source_key = 'tka-platform';

  for v_package in select value from jsonb_array_elements(p_packages)
  loop
    if jsonb_typeof(v_package) <> 'object'
       or nullif(v_package->>'id', '') is null
       or nullif(v_package->>'title', '') is null
       or coalesce(jsonb_typeof(v_package->'questions'), '') <> 'array' then
      raise exception 'Metadata paket atau daftar soal tidak valid';
    end if;

    v_package_questions := jsonb_array_length(v_package->'questions');
    if v_package_questions < 1 then
      raise exception 'Paket terbit tidak boleh kosong';
    end if;
    v_question_count := v_question_count + v_package_questions;
    if v_question_count > 5000 then
      raise exception 'Jumlah soal melebihi batas snapshot';
    end if;

    v_package_hash := md5(v_package::text);
    insert into public.universe_question_packages (
      source_key, source_package_id, title, subtest, description,
      activity_type, target_mode, show_results, source_published_at,
      content_hash, is_active, synced_at
    ) values (
      'tka-platform',
      (v_package->>'id')::uuid,
      v_package->>'title',
      v_package->>'subtest',
      v_package->>'description',
      v_package->>'activity_type',
      v_package->>'target_mode',
      nullif(v_package->>'show_results', '')::boolean,
      nullif(v_package->>'published_at', '')::timestamptz,
      v_package_hash,
      true,
      now()
    )
    on conflict (source_key, source_package_id) do update set
      title = excluded.title,
      subtest = excluded.subtest,
      description = excluded.description,
      activity_type = excluded.activity_type,
      target_mode = excluded.target_mode,
      show_results = excluded.show_results,
      source_published_at = excluded.source_published_at,
      content_hash = excluded.content_hash,
      is_active = true,
      synced_at = now()
    returning id into v_package_id;

    for v_question in select value from jsonb_array_elements(v_package->'questions')
    loop
      if jsonb_typeof(v_question) <> 'object'
         or nullif(v_question->>'id', '') is null then
        raise exception 'ID soal tidak valid pada paket %', v_package->>'title';
      end if;

      insert into public.universe_questions (
        package_id, source_question_id, question_type, sort_order,
        payload, content_hash, is_active, synced_at
      ) values (
        v_package_id,
        (v_question->>'id')::uuid,
        v_question->>'question_type',
        coalesce(nullif(v_question->>'sort_order', '')::integer, 0),
        v_question,
        md5(v_question::text),
        true,
        now()
      )
      on conflict (package_id, source_question_id) do update set
        question_type = excluded.question_type,
        sort_order = excluded.sort_order,
        payload = excluded.payload,
        content_hash = excluded.content_hash,
        is_active = true,
        synced_at = now();
    end loop;

    v_package_count := v_package_count + 1;
  end loop;

  insert into public.universe_question_sync_runs (
    source_key, status, package_count, question_count, content_hash, message
  ) values (
    'tka-platform', 'success', v_package_count, v_question_count,
    p_content_hash, 'Snapshot tersimpan secara atomik.'
  );

  return jsonb_build_object(
    'status', 'success',
    'package_count', v_package_count,
    'question_count', v_question_count,
    'content_hash', p_content_hash
  );
end;
$$;

revoke all on function public.sync_universe_question_snapshot(jsonb, text) from public, anon, authenticated;
grant execute on function public.sync_universe_question_snapshot(jsonb, text) to service_role;
