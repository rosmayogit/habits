import { supabase } from './supabaseClient'

export async function getOrCreateActiveCycle(userId) {
  const { data: active, error: activeError } = await supabase
    .from('cycles')
    .select('*')
    .eq('user_id', userId)
    .is('completed_at', null)
    .order('cycle_number', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (activeError) throw activeError
  if (active) return active

  const { data: last, error: lastError } = await supabase
    .from('cycles')
    .select('cycle_number')
    .eq('user_id', userId)
    .order('cycle_number', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (lastError) throw lastError

  const { data: created, error: createError } = await supabase
    .from('cycles')
    .insert({ user_id: userId, cycle_number: (last?.cycle_number ?? 0) + 1, reward_text: '' })
    .select()
    .single()

  if (createError) throw createError
  return created
}

export async function setCycleReward(cycleId, rewardText) {
  const { data, error } = await supabase
    .from('cycles')
    .update({ reward_text: rewardText })
    .eq('id', cycleId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function completeCycle(cycleId, completedDate) {
  const { error } = await supabase
    .from('cycles')
    .update({ completed_at: completedDate })
    .eq('id', cycleId)

  if (error) throw error
}
