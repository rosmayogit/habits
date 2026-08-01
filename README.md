# Habit Quest

Asistente personal gamificado para seguir un plan de hábitos (ejercicio, nutrición, lectura, peso) en ciclos de 15 días.

## Stack

- React + Vite + Tailwind
- Supabase (Auth + Postgres + Storage)

## Setup local

1. `npm install`
2. Copia `.env.example` a `.env` y rellena `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (Project Settings → API en tu proyecto de Supabase).
3. En el proyecto de Supabase, pega el contenido de `supabase/schema.sql` en el SQL Editor y ejecútalo. Crea las tablas (`cycles`, `daily_logs`, `ritual_videos`), las políticas de RLS y el bucket de Storage para los vídeos.
4. `npm run dev`
