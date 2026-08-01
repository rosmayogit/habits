import { useEffect, useState } from 'react'
import { todayLocalDateString } from '../lib/dates'
import { CYCLE_LENGTH, computeProgress } from '../lib/streak'
import { fetchLogsForCycle, upsertTodayLog } from '../lib/dailyLogs'
import { completeCycle, getOrCreateActiveCycle } from '../lib/cycles'
import Centered from '../components/Centered'

const EMPTY_TODAY = { did_exercise: false, ate_well: false, did_read: false }

export default function Dashboard({ userId, cycle, onSignOut, onCycleCompleted }) {
  const [logs, setLogs] = useState(null)
  const [today, setToday] = useState(EMPTY_TODAY)
  const [weightInput, setWeightInput] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const todayStr = todayLocalDateString()

  useEffect(() => {
    let cancelled = false
    fetchLogsForCycle(cycle.id)
      .then((data) => {
        if (cancelled) return
        setLogs(data)
        const todayLog = data.find((log) => log.log_date === todayStr)
        if (todayLog) {
          setToday({
            did_exercise: todayLog.did_exercise,
            ate_well: todayLog.ate_well,
            did_read: todayLog.did_read,
          })
          setWeightInput(todayLog.weight_kg ?? '')
        }
      })
      .catch((err) => setError(err.message))
    return () => {
      cancelled = true
    }
  }, [cycle.id, todayStr])

  if (logs === null) return <Centered>Cargando...</Centered>

  const logsByDate = Object.fromEntries(logs.map((log) => [log.log_date, log]))
  logsByDate[todayStr] = { ...logsByDate[todayStr], ...today }
  const { effectiveCount } = computeProgress(cycle.started_at, logsByDate, todayStr)
  const dayCount = Math.min(effectiveCount, CYCLE_LENGTH)

  async function persist(nextToday, nextWeightInput) {
    setSaving(true)
    setError(null)
    try {
      const weightKg = nextWeightInput === '' ? null : Number(nextWeightInput)
      const saved = await upsertTodayLog({
        userId,
        cycleId: cycle.id,
        logDate: todayStr,
        values: { ...nextToday, weight_kg: weightKg },
      })

      const updatedLogs = [...logs.filter((log) => log.log_date !== todayStr), saved]
      setLogs(updatedLogs)

      const updatedLogsByDate = Object.fromEntries(updatedLogs.map((log) => [log.log_date, log]))
      const { effectiveCount: newCount } = computeProgress(cycle.started_at, updatedLogsByDate, todayStr)

      if (newCount >= CYCLE_LENGTH) {
        await completeCycle(cycle.id, todayStr)
        const nextCycle = await getOrCreateActiveCycle(userId)
        onCycleCompleted({ rewardText: cycle.reward_text, nextCycle })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  function toggleHabit(key) {
    const nextToday = { ...today, [key]: !today[key] }
    setToday(nextToday)
    persist(nextToday, weightInput)
  }

  function handleWeightBlur() {
    persist(today, weightInput)
  }

  return (
    <div className="min-h-svh bg-white dark:bg-gray-900 p-6 flex flex-col items-center gap-8">
      <div className="w-full max-w-sm flex justify-between items-center">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Habit Quest</h1>
        <button onClick={onSignOut} className="text-sm text-gray-500 dark:text-gray-400 hover:underline">
          Cerrar sesión
        </button>
      </div>

      <div className="text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Ciclo {cycle.cycle_number} · Premio: {cycle.reward_text}
        </p>
        <p className="text-4xl font-bold text-gray-900 dark:text-gray-100">
          Día {dayCount} de {CYCLE_LENGTH}
        </p>
      </div>

      <div className="w-full max-w-sm flex flex-col gap-3">
        <HabitCheckbox label="Ejercicio" checked={today.did_exercise} onChange={() => toggleHabit('did_exercise')} />
        <HabitCheckbox label="Comí bien" checked={today.ate_well} onChange={() => toggleHabit('ate_well')} />
        <HabitCheckbox label="Leí" checked={today.did_read} onChange={() => toggleHabit('did_read')} />

        <label className="flex items-center gap-3 p-3 border rounded-lg border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
          Peso (kg)
          <input
            type="number"
            step="0.1"
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            onBlur={handleWeightBlur}
            className="ml-auto w-20 border border-gray-300 dark:border-gray-700 rounded px-2 py-1 bg-transparent"
          />
        </label>
      </div>

      {saving && <p className="text-sm text-gray-400">Guardando...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}

function HabitCheckbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 p-3 border rounded-lg border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-5" />
      {label}
    </label>
  )
}
