import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

// session === undefined mientras carga, null si no hay sesión, objeto si hay.
export function useAuth() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return { session, loading: session === undefined }
}
