import { supabase } from './supabaseClient.js'

export async function getOrCreateUser(telegramUser) {
  const { data: existing, error: selectError } = await supabase
    .from('users')
    .select('*')
    .eq('telegram_id', telegramUser.id)
    .maybeSingle()

  if (selectError) throw selectError
  if (existing) return existing

  const { data: created, error: insertError } = await supabase
    .from('users')
    .insert({
      telegram_id: telegramUser.id,
      telegram_username: telegramUser.username ?? null,
    })
    .select()
    .single()

  if (insertError) throw insertError
  return created
}
