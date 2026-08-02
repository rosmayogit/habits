import 'dotenv/config'
import { Telegraf } from 'telegraf'
import { getOrCreateUser } from './lib/users.js'

const botToken = process.env.TELEGRAM_BOT_TOKEN
if (!botToken) {
  throw new Error('Falta TELEGRAM_BOT_TOKEN. Copia .env.example a .env y rellénalo.')
}

const bot = new Telegraf(botToken)

bot.start(async (ctx) => {
  try {
    const user = await getOrCreateUser(ctx.from)
    await ctx.reply(
      `Hola, ${ctx.from.first_name}. Ya estás registrado en Yomemi (id interno: ${user.id}).`
    )
  } catch (err) {
    console.error('Error en /start:', err)
    await ctx.reply('Algo falló guardándote en la base de datos. Revisa los logs del bot.')
  }
})

bot.launch()
console.log('Yomemi bot arrancado (long polling). Ctrl+C para parar.')

process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))
