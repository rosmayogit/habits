import { useState } from 'react'
import { setCycleReward } from '../lib/cycles'

export default function Onboarding({ cycle, onSaved }) {
  const [reward, setReward] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!reward.trim()) return

    setSaving(true)
    setError(null)
    try {
      const updated = await setCycleReward(cycle.id, reward.trim())
      onSaved(updated)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-svh flex items-center justify-center bg-white dark:bg-gray-900 p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Ciclo {cycle.cycle_number}: ¿cuál es tu premio?
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Lo verás al completar los 15 días.
        </p>
        <input
          type="text"
          value={reward}
          onChange={(e) => setReward(e.target.value)}
          placeholder="Ej. un vestido"
          required
          className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 bg-transparent"
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded px-3 py-2 disabled:opacity-50"
        >
          {saving ? 'Guardando...' : 'Empezar ciclo'}
        </button>
      </form>
    </div>
  )
}
