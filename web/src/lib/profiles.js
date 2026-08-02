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

  if (insertError) throw insertError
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
