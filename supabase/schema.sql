-- Yomemi — schema (Sprint 0 revisado: web con Auth real + bot vinculado)
-- Pega este archivo completo en Supabase → SQL Editor → New query → Run.
--
-- Reemplaza por completo el schema anterior (users/screenshots/reflections
-- sueltas) y el de Habit Quest (cycles/daily_logs/ritual_videos), que ya
-- no se usan.
--
-- Modelo:
-- - La web usa Supabase Auth (email+contraseña). Cada usuario autenticado
--   tiene una fila en `profiles` (mismo id que auth.users), con RLS real
--   basada en auth.uid() — cada quien solo ve/edita su propio perfil.
-- - El bot de Telegram no usa Supabase Auth: es un cliente de confianza
--   que se conecta con la clave "service_role" (salta RLS). Vincula un
--   telegram_id a un profile existente cuando el usuario abre el enlace
--   de Telegram al terminar el onboarding en la web.
-- - `screenshots` y `reflections` solo las toca el bot: RLS activa sin
--   policies, así que ni la clave "anon" ni un usuario de Supabase Auth
--   pueden leerlas o escribirlas directamente.

drop table if exists public.screenshots cascade;
drop table if exists public.reflections cascade;
drop table if exists public.users cascade;
drop table if exists public.profiles cascade;
drop table if exists public.cycles cascade;
drop table if exists public.daily_logs cascade;
drop table if exists public.ritual_videos cascade;

-- ============================================================
-- profiles: onboarding + vinculación con Telegram, uno por usuario de Auth
-- ============================================================
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  telegram_id bigint unique,
  objetivo text not null default 'recomposicion_corporal',
  goals text[] not null default '{}',
  why_text text,
  tracking_tools text[] not null default '{}',
  tracking_tools_other text,
  tracking_frequency text check (tracking_frequency in ('daily', 'weekly')),
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles: select own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles: insert own" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles: update own" on public.profiles
  for update using (auth.uid() = id);

-- ============================================================
-- screenshots: capturas de apps de terceros (Strava, MyFitnessPal, báscula...)
-- ============================================================
create table public.screenshots (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  telegram_file_id text not null,
  source_app text,
  parsed_data jsonb,
  created_at timestamptz not null default now()
);

alter table public.screenshots enable row level security;

-- ============================================================
-- reflections: respuestas a "¿por qué falló/avanzó hoy?"
-- ============================================================
create table public.reflections (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  prompt text not null,
  response_text text,
  created_at timestamptz not null default now()
);

alter table public.reflections enable row level security;
