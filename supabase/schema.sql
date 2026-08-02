-- Yomemi — schema inicial (Sprint 0)
-- Pega este archivo completo en Supabase → SQL Editor → New query → Run.
--
-- A diferencia de Habit Quest, aquí no hay Supabase Auth: los usuarios se
-- identifican por su telegram_id, y el único cliente que habla con esta
-- base de datos es el propio bot, usando la clave "service_role" (privada),
-- que ignora las políticas de RLS por diseño.
--
-- Aun así activamos RLS en todas las tablas SIN crear policies. Efecto:
-- ni la clave "anon" ni un usuario autenticado por Supabase Auth pueden
-- leer ni escribir nada aquí, pase lo que pase con esas claves. Solo
-- service_role (el bot) tiene acceso. Es la barrera correcta cuando el
-- backend, no el cliente final, es quien decide qué ve cada usuario.

-- ============================================================
-- users: una fila por usuario de Telegram
-- ============================================================
create table public.users (
  id uuid primary key default gen_random_uuid(),
  telegram_id bigint not null unique,
  telegram_username text,
  purpose_audio_file_id text,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;

-- ============================================================
-- screenshots: capturas de apps de terceros (Strava, MyFitnessPal, báscula...)
-- parsed_data guarda lo que extrae el vision API (formato aún no fijado)
-- ============================================================
create table public.screenshots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  telegram_file_id text not null,
  source_app text,
  parsed_data jsonb,
  created_at timestamptz not null default now()
);

alter table public.screenshots enable row level security;

-- ============================================================
-- reflections: respuestas del usuario a "¿por qué falló/avanzó hoy?"
-- ============================================================
create table public.reflections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  prompt text not null,
  response_text text,
  created_at timestamptz not null default now()
);

alter table public.reflections enable row level security;
