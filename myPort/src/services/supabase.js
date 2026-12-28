import { createClient } from '@supabase/supabase-js'

const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env
export const supabase = url && key ? createClient(url, key) : null

export async function result(request) {
  const { data, error } = await request
  if (error) throw error
  return data
}
