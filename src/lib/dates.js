// "Día" = medianoche hora local del navegador (decisión de producto del Sprint 0).
export function todayLocalDateString() {
  return dateToLocalString(new Date())
}

function dateToLocalString(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Fechas (YYYY-MM-DD) desde startStr (incluido) hasta endStrExclusive (excluido).
export function dateStringsBetween(startStr, endStrExclusive) {
  const dates = []
  const cur = new Date(`${startStr}T00:00:00`)
  const end = new Date(`${endStrExclusive}T00:00:00`)
  while (cur < end) {
    dates.push(dateToLocalString(cur))
    cur.setDate(cur.getDate() + 1)
  }
  return dates
}
