import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const BUCKET = 'site-media'
export const isSupabaseConfigured = Boolean(url && anonKey)

let client: SupabaseClient | null = null

/** Browser-side Supabase client. Returns null when env vars are missing (site then uses local images). */
export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null
  if (!client) client = createClient(url!, anonKey!)
  return client
}
