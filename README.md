# Yomemi

App de autocuidado (recomposición corporal: peso, nutrición, ejercicio) con dos superficies:

- **`web/`** — landing, registro/login y onboarding (React + Vite + Tailwind + Supabase Auth).
- **`bot/`** — bot de Telegram para el día a día: mandar capturas de apps de tracking y reflexionar sobre el progreso (Node.js + Telegraf).

Cada carpeta tiene su propio `package.json`, `.env.example` y README con los pasos de setup.

## Stack

- Frontend: React + Vite + Tailwind
- Backend: Supabase (Auth + Postgres), sin backend propio más allá del bot
- Bot: Node.js + Telegraf (long polling)
- Vision: Claude vision API (Anthropic), para parsear capturas — aún no implementado

## Setup

1. En el proyecto de Supabase, pega el contenido de `supabase/schema.sql` en el SQL Editor y ejecútalo. Crea `profiles` (con RLS real vía Supabase Auth) y `screenshots`/`reflections` (solo accesibles por el bot).
2. Sigue el README de `web/` para la parte de registro/onboarding.
3. Sigue el README de `bot/` para el bot de Telegram.

## Cómo se conectan

Al terminar el onboarding en la web, se muestra un enlace `https://t.me/<bot>?start=<profile_id>`. Al abrirlo, el bot vincula tu `telegram_id` a tu perfil — desde ahí, el bot ya sabe quién eres.
