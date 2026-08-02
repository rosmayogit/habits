# Yomemi

Bot de Telegram que centraliza datos de autocuidado (capturas de apps de fitness/nutrición) y ayuda a reflexionar sobre por qué los hábitos funcionan o fallan.

## Stack

- Node.js + Telegraf (bot de Telegram, long polling)
- Supabase (Postgres) como almacenamiento, accedido con la clave `service_role` — el bot es el único cliente
- Claude vision API (Anthropic) para parsear capturas de pantalla

## Setup local

1. `npm install`
2. Copia `.env.example` a `.env` y rellena:
   - `TELEGRAM_BOT_TOKEN`: dado por @BotFather al crear el bot.
   - `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`: Project Settings → API Keys en tu proyecto de Supabase (la key `service_role`/secreta, no la `anon`/pública).
3. En el proyecto de Supabase, pega el contenido de `supabase/schema.sql` en el SQL Editor y ejecútalo.
4. `npm run dev` (reinicia solo al guardar cambios) o `npm start`.
