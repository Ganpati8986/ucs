'use client'

import { useState } from 'react'
import { Loader2, Lock } from 'lucide-react'
import { getSupabase } from '@/lib/supabase'

const inputClass =
  'w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30'

export function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await getSupabase()!.auth.signInWithPassword({ email, password })
    if (error) setError('Wrong email or password.')
    setBusy(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-xl border border-border bg-white p-8 shadow-lg">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-navy text-white">
          <Lock className="size-5" aria-hidden />
        </span>
        <h1 className="mt-4 text-center font-heading text-2xl font-extrabold text-navy">Website Admin</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">Ursuline Convent School</p>

        <div className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-xs font-bold text-navy">
            Email
            <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-bold text-navy">
            Password
            <input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
          </label>
          {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-navy disabled:opacity-60"
          >
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
            Login
          </button>
        </div>
      </form>
    </div>
  )
}
