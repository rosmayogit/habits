import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { getOrCreateProfile } from '../lib/profiles'
import Centered from '../components/Centered'
import Onboarding from './Onboarding'
import TelegramLink from './TelegramLink'

export default function AuthenticatedApp({ userId }) {
  const [profile, setProfile] = useState(undefined)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    getOrCreateProfile(userId)
      .then((p) => {
        if (!cancelled) setProfile(p)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
    return () => {
      cancelled = true
    }
  }, [userId])

  if (error) return <Centered>Error: {error}</Centered>
  if (profile === undefined) return <Centered>Cargando...</Centered>

  if (!profile.onboarding_completed_at) {
    return <Onboarding profile={profile} onCompleted={setProfile} />
  }

  if (!profile.telegram_id) {
    return <TelegramLink profile={profile} />
  }

  return (
    <Centered>
      <div className="flex flex-col gap-4 items-center">
        <p className="text-gray-900 dark:text-gray-100">
          Todo listo. Usa el bot de Telegram para el día a día.
        </p>
        <button
          onClick={() => supabase.auth.signOut()}
          className="text-sm text-gray-500 dark:text-gray-400 hover:underline"
        >
          Cerrar sesión
        </button>
      </div>
    </Centered>
  )
}
