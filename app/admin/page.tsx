'use client'

import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Loader2 } from 'lucide-react'
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'
import { AdminLogin } from '@/components/admin/login'
import { AdminDashboard } from '@/components/admin/dashboard'

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sb = getSupabase()
    if (!sb) {
      setReady(true)
      return
    }
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (!isSupabaseConfigured) {
    return (
      <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-3 p-6">
        <h1 className="font-heading text-2xl font-extrabold text-navy">Admin panel is not connected yet</h1>
        <p className="text-muted-foreground">
          Add <code className="rounded bg-muted px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
          <code className="rounded bg-muted px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to the environment
          variables and build the site again. See <b>ADMIN-SETUP.md</b>.
        </p>
      </div>
    )
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" aria-label="Loading" />
      </div>
    )
  }

  return session ? <AdminDashboard session={session} /> : <AdminLogin />
}
