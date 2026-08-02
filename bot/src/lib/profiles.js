import { supabase } from './supabaseClient.js'

export async function linkTelegramAccount(profileId, telegramId) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ telegram_id: telegramId })
    .eq('id', profileId)
    .select()
    .maybeSingle()

  if (error) throw error
  return data
}

export async function getProfileByTelegramId(telegramId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('telegram_id', telegramId)
    .maybeSingle()

  if (error) throw error
  return data
}
