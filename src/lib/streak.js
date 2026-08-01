import { dateStringsBetween } from './dates'

export const CYCLE_LENGTH = 15

function isCountedDay(log) {
  return !!log && (log.did_exercise || log.ate_well || log.did_read)
}

// Regla de gracia: un día cuenta con >=1 de 3 hábitos. Un día en blanco
// (0 de 3, incluido un día sin ningún registro) corta la racha activa,
// pero no reinicia el ciclo — solo el contador vuelve a 0.
export function computeProgress(cycleStartDate, logsByDate, todayStr) {
  const sealedDates = dateStringsBetween(cycleStartDate, todayStr)

  let streak = 0
  for (const date of sealedDates) {
    streak = isCountedDay(logsByDate[date]) ? streak + 1 : 0
  }

  const todayCounted = isCountedDay(logsByDate[todayStr])
  const effectiveCount = todayCounted ? streak + 1 : streak

  return { streak, todayCounted, effectiveCount }
}
