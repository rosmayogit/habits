import { useState } from 'react'
import { saveOnboarding } from '../lib/profiles'
import { GOAL_OPTIONS, TRACKING_TOOL_OPTIONS, FREQUENCY_OPTIONS } from '../lib/onboardingOptions'

const TOTAL_STEPS = 5

export default function Onboarding({ profile, onCompleted }) {
  const [step, setStep] = useState(1)
  const [goals, setGoals] = useState([])
  const [whyText, setWhyText] = useState('')
  const [trackingTools, setTrackingTools] = useState([])
  const [trackingToolsOther, setTrackingToolsOther] = useState('')
  const [frequency, setFrequency] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  function toggle(list, setList, value) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])
  }

  function goNext() {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS))
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 1))
  }

  async function handleFinish() {
    setSaving(true)
    setError(null)
    try {
      const updated = await saveOnboarding(profile.id, {
        goals,
        why_text: whyText,
        tracking_tools: trackingTools,
        tracking_tools_other: trackingTools.includes('otro') ? trackingToolsOther : null,
        tracking_frequency: frequency,
      })
      onCompleted(updated)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-svh flex items-center justify-center bg-white dark:bg-gray-900 p-6">
      <div className="w-full max-w-sm flex flex-col gap-6">
        <p className="text-sm text-gray-500 dark:text-gray-400">Paso {step} de {TOTAL_STEPS}</p>

        {step === 1 && (
          <StepShell title="Tu objetivo de autocuidado">
            <p className="text-lg text-gray-900 dark:text-gray-100">Recomposición corporal</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Por ahora es el único objetivo disponible.
            </p>
            <NextButton onClick={goNext} />
          </StepShell>
        )}

        {step === 2 && (
          <StepShell title="¿Qué quieres conseguir?">
            <OptionList
              options={GOAL_OPTIONS}
              selected={goals}
              onToggle={(value) => toggle(goals, setGoals, value)}
            />
            <NavButtons onBack={goBack} onNext={goNext} nextDisabled={goals.length === 0} />
          </StepShell>
        )}

        {step === 3 && (
          <StepShell title="¿Por qué quieres conseguirlo?">
            <textarea
              value={whyText}
              onChange={(e) => setWhyText(e.target.value)}
              rows={4}
              placeholder="Escribe tu motivo..."
              className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 bg-transparent"
            />
            <NavButtons onBack={goBack} onNext={goNext} nextDisabled={!whyText.trim()} />
          </StepShell>
        )}

        {step === 4 && (
          <StepShell title="¿Qué usas ahora para trackear?">
            <OptionList
              options={TRACKING_TOOL_OPTIONS}
              selected={trackingTools}
              onToggle={(value) => toggle(trackingTools, setTrackingTools, value)}
            />
            {trackingTools.includes('otro') && (
              <input
                type="text"
                value={trackingToolsOther}
                onChange={(e) => setTrackingToolsOther(e.target.value)}
                placeholder="¿Cuál?"
                className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 bg-transparent"
              />
            )}
            <NavButtons onBack={goBack} onNext={goNext} nextDisabled={trackingTools.length === 0} />
          </StepShell>
        )}

        {step === 5 && (
          <StepShell title="¿Cuándo quieres trackear?">
            <div className="flex flex-col gap-2">
              {FREQUENCY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-3 p-3 border rounded-lg border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <input
                    type="radio"
                    name="frequency"
                    checked={frequency === opt.value}
                    onChange={() => setFrequency(opt.value)}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <div className="flex justify-between gap-2">
              <button
                type="button"
                onClick={goBack}
                className="text-sm text-gray-500 dark:text-gray-400 hover:underline"
              >
                Atrás
              </button>
              <button
                type="button"
                onClick={handleFinish}
                disabled={!frequency || saving}
                className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded px-4 py-2 disabled:opacity-50"
              >
                {saving ? 'Guardando...' : 'Terminar'}
              </button>
            </div>
          </StepShell>
        )}
      </div>
    </div>
  )
}

function StepShell({ title, children }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h1>
      {children}
    </div>
  )
}

function OptionList({ options, selected, onToggle }) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <label
          key={opt.value}
          className="flex items-center gap-3 p-3 border rounded-lg border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100"
        >
          <input
            type="checkbox"
            checked={selected.includes(opt.value)}
            onChange={() => onToggle(opt.value)}
          />
          {opt.label}
        </label>
      ))}
    </div>
  )
}

function NextButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded px-4 py-2 self-start"
    >
      Siguiente
    </button>
  )
}

function NavButtons({ onBack, onNext, nextDisabled }) {
  return (
    <div className="flex justify-between gap-2">
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-gray-500 dark:text-gray-400 hover:underline"
      >
        Atrás
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded px-4 py-2 disabled:opacity-50"
      >
        Siguiente
      </button>
    </div>
  )
}
