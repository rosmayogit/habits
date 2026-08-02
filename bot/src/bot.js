import 'dotenv/config'
import { Telegraf } from 'telegraf'
import { getProfileByTelegramId, linkTelegramAccount } from './lib/profiles.js'

const botToken = process.env.TELEGRAM_BOT_TOKEN
if (!botToken) {
  throw new Error('Falta TELEGRAM_BOT_TOKEN. Copia .env.example a .env y rellénalo.')
}

const bot = new Telegraf(botToken)

bot.start(async (ctx) => {
  const profileId = ctx.startPayload

  try {
    if (profileId) {
      const profile = await linkTelegramAccount(profileId, ctx.from.id)
      if (!profile) {
        await ctx.reply('No encontré esa cuenta. Vuelve a abrir el enlace desde la web.')
        return
      }
      await ctx.reply('Cuenta vinculada. Ya puedes mandarme tus capturas de tracking por aquí.')
      return
    }

    const profile = await getProfileByTelegramId(ctx.from.id)
    if (!profile) {
      await ctx.reply(
        'Todavía no vinculaste tu cuenta. Completa el registro y el onboarding en la web primero.'
      )
      return
    }

    await ctx.reply(`Hola de nuevo, ${ctx.from.first_name}.`)
  } catch (err) {
    console.error('Error en /start:', err)
    await ctx.reply('Algo falló hablando con la base de datos. Revisa los logs del bot.')
  }
})

bot.launch()
console.log('Yomemi bot arrancado (long polling). Ctrl+C para parar.')

process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))
