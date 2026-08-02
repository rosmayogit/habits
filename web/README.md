# Yomemi — web

Landing, registro/login y onboarding (5 pasos) antes de pasar al bot de Telegram para el día a día.

## Setup local

1. `npm install`
2. Copia `.env.example` a `.env` y rellena:
   - `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`: Project Settings → API Keys en tu proyecto de Supabase (la key `anon`/pública).
   - `VITE_TELEGRAM_BOT_USERNAME`: el username del bot que creaste en @BotFather (sin la `@`), para construir el enlace de vinculación al final del onboarding.
3. `npm run dev`.
