-- Habit Quest — schema inicial (Sprint 0)
-- Pega este archivo completo en Supabase → SQL Editor → New query → Run.
--
-- RLS = Row Level Security: reglas a nivel de fila que Postgres aplica
-- automáticamente. Sin ellas, cualquier usuario autenticado podría leer o
-- editar los datos de otros usuarios con solo conocer la URL del proyecto.
-- Cada tabla se activa con ENABLE ROW LEVEL SECURITY y luego se definen
-- policies que dicen "solo puedes tocar las filas donde user_id = tú".

-- ============================================================
-- cycles: cada ciclo de 15 días y su premio
-- ============================================================
create table public.cycles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  cycle_number integer not null,
  reward_text text not null default '',
  started_at date not null default current_date,
  completed_at date,
  created_at timestamptz not null default now(),
  unique (user_id, cycle_number)
);

alter table public.cycles enable row level security;

create policy "cycles: select own" on public.cycles
  for select using (auth.uid() = user_id);

create policy "cycles: insert own" on public.cycles
  for insert with check (auth.uid() = user_id);

create policy "cycles: update own" on public.cycles
  for update using (auth.uid() = user_id);

-- ============================================================
-- daily_logs: checkins diarios (3 hábitos + peso) por ciclo
-- ============================================================
create table public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  cycle_id uuid not null references public.cycles (id) on delete cascade,
  log_date date not null,
  did_exercise boolean not null default false,
  ate_well boolean not null default false,
  did_read boolean not null default false,
  weight_kg numeric(5, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, log_date)
);

alter table public.daily_logs enable row level security;

create policy "daily_logs: select own" on public.daily_logs
  for select using (auth.uid() = user_id);

create policy "daily_logs: insert own" on public.daily_logs
  for insert with check (auth.uid() = user_id);

create policy "daily_logs: update own" on public.daily_logs
  for update using (auth.uid() = user_id);

-- ============================================================
-- ritual_videos: el vídeo "por qué hago esto" (uno por usuario, sin galería)
-- ============================================================
create table public.ritual_videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  storage_path text not null,
  created_at timestamptz not null default now()
);

alter table public.ritual_videos enable row level security;

create policy "ritual_videos: select own" on public.ritual_videos
  for select using (auth.uid() = user_id);

create policy "ritual_videos: insert own" on public.ritual_videos
  for insert with check (auth.uid() = user_id);

create policy "ritual_videos: update own" on public.ritual_videos
  for update using (auth.uid() = user_id);

create policy "ritual_videos: delete own" on public.ritual_videos
  for delete using (auth.uid() = user_id);

-- ============================================================
-- Storage: bucket privado para los vídeos ritual
-- Cada usuario sube a una carpeta con su propio user id como prefijo
-- (ej. "3fa2.../ritual.mp4"), y la policy solo deja tocar esa carpeta.
-- ============================================================
insert into storage.buckets (id, name, public)
values ('ritual-videos', 'ritual-videos', false);

create policy "ritual-videos: select own folder" on storage.objects
  for select using (
    bucket_id = 'ritual-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "ritual-videos: insert own folder" on storage.objects
  for insert with check (
    bucket_id = 'ritual-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "ritual-videos: update own folder" on storage.objects
  for update using (
    bucket_id = 'ritual-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "ritual-videos: delete own folder" on storage.objects
  for delete using (
    bucket_id = 'ritual-videos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
