import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error(
    'Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY. Copia .env.example a .env y rellénalas.'
  )
}

// service_role: el bot es el único cliente de confianza, salta las RLS.
// Nunca exponer esta key fuera del servidor.
export const supabase = createClient(supabaseUrl, supabaseServiceRoleKey)
