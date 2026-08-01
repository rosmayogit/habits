import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { getOrCreateActiveCycle } from '../lib/cycles'
import Centered from '../components/Centered'
import Onboarding from './Onboarding'
import Dashboard from './Dashboard'
import Reward from './Reward'

export default function AuthenticatedApp({ userId }) {
  const [cycle, setCycle] = useState(undefined)
  const [rewardText, setRewardText] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    getOrCreateActiveCycle(userId)
      .then((c) => {
        if (!cancelled) setCycle(c)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
    return () => {
      cancelled = true
    }
  }, [userId])

  if (error) return <Centered>Error: {error}</Centered>
  if (cycle === undefined) return <Centered>Cargando...</Centered>

  if (rewardText !== null) {
    return <Reward rewardText={rewardText} onContinue={() => setRewardText(null)} />
  }

  if (!cycle.reward_text) {
    return <Onboarding cycle={cycle} onSaved={setCycle} />
  }

  return (
    <Dashboard
      userId={userId}
      cycle={cycle}
      onSignOut={() => supabase.auth.signOut()}
      onCycleCompleted={({ rewardText: completedRewardText, nextCycle }) => {
        setRewardText(completedRewardText)
        setCycle(nextCycle)
      }}
    />
  )
}
