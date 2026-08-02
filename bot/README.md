# Yomemi — bot

Bot de Telegram para el uso diario: vincular tu cuenta creada en `web/`, mandar capturas de apps de tracking y reflexionar sobre el progreso.

## Setup local

1. `npm install`
2. Copia `.env.example` a `.env` y rellena:
   - `TELEGRAM_BOT_TOKEN`: dado por @BotFather al crear el bot.
   - `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`: Project Settings → API Keys en tu proyecto de Supabase (la key `service_role`/secreta, no la `anon`/pública — el bot es un cliente de confianza que salta las RLS).
   - `ANTHROPIC_API_KEY`: console.anthropic.com → API Keys (para el parsing de capturas, aún no implementado).
3. `npm run dev` (reinicia solo al guardar cambios) o `npm start`.

## Vinculación de cuenta

El bot no tiene registro propio. Al mandar `/start` sin nada más, si tu Telegram no está vinculado a ningún perfil, te pide que completes el registro en la web primero. La vinculación real ocurre cuando abres el enlace `https://t.me/<bot>?start=<profile_id>` que te da la web al terminar el onboarding.
