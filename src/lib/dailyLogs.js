import { supabase } from './supabaseClient'

export async function fetchLogsForCycle(cycleId) {
  const { data, error } = await supabase
    .from('daily_logs')
    .select('*')
    .eq('cycle_id', cycleId)
    .order('log_date', { ascending: true })

  if (error) throw error
  return data
}

// Envía siempre el estado completo del día (no un parche parcial): así el
// upsert nunca sobrescribe un checkbox ya guardado con su valor por defecto.
export async function upsertTodayLog({ userId, cycleId, logDate, values }) {
  const { data, error } = await supabase
    .from('daily_logs')
    .upsert(
      { user_id: userId, cycle_id: cycleId, log_date: logDate, ...values },
      { onConflict: 'user_id,log_date' }
    )
    .select()
    .single()

  if (error) throw error
  return data
}
