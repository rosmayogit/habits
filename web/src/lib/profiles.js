import { supabase } from './supabaseClient'

export async function getOrCreateProfile(userId) {
  const { data: existing, error: selectError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle()

  if (selectError) throw selectError
  if (existing) return existing

  const { data: created, error: insertError } = await supabase
    .from('profiles')
    .insert({ id: userId })
    .select()
    .single()

  if (insertError) {
    // 23505 = unique_violation: otra llamada concurrente (p. ej. el doble
    // efecto de StrictMode en desarrollo) ya creó el perfil primero.
    if (insertError.code === '23505') {
      const { data: raceWinner, error: refetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()
      if (refetchError) throw refetchError
      return raceWinner
    }
    throw insertError
  }
  return created
}

export async function saveOnboarding(profileId, values) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...values, onboarding_completed_at: new Date().toISOString() })
    .eq('id', profileId)
    .select()
    .single()

  if (error) throw error
  return data
}
