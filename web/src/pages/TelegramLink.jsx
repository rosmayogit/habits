const botUsername = import.meta.env.VITE_TELEGRAM_BOT_USERNAME

export default function TelegramLink({ profile }) {
  const linkUrl = botUsername
    ? `https://t.me/${botUsername}?start=${profile.id}`
    : null

  return (
    <div className="min-h-svh flex items-center justify-center bg-white dark:bg-gray-900 p-6 text-center">
      <div className="flex flex-col items-center gap-4 max-w-sm">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Ya casi está
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Abre este enlace para vincular tu cuenta con el bot de Telegram. Ahí es donde vas a mandar tus capturas y trackear el día a día.
        </p>
        {linkUrl ? (
          <a
            href={linkUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded px-4 py-2"
          >
            Abrir Telegram
          </a>
        ) : (
          <p className="text-sm text-red-500">
            Falta configurar VITE_TELEGRAM_BOT_USERNAME en .env.
          </p>
        )}
      </div>
    </div>
  )
}
