'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { Loader2, RotateCcw, Upload } from 'lucide-react'
import { SLOTS, SLOT_GROUPS, type Slot } from '@/lib/site-images'
import { replaceSlot, resetSlot } from './admin-api'
import type { Notify } from './dashboard'

type Row = { slot: string; url: string; path: string }

export function SlotGrid({ sb, notify }: { sb: SupabaseClient; notify: Notify }) {
  const [rows, setRows] = useState<Record<string, Row>>({})
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    const { data, error } = await sb.from('site_images').select('slot,url,path')
    if (error) notify('err', `Could not load images: ${error.message}`)
    else setRows(Object.fromEntries((data as Row[]).map((r) => [r.slot, r])))
    setLoading(false)
  }, [sb, notify])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <Loader2 className="mx-auto mt-10 size-8 animate-spin text-primary" aria-label="Loading" />

  return (
    <div className="flex flex-col gap-12">
      <p className="max-w-3xl text-muted-foreground">
        Every picture on the website is listed below. Click <b>Replace image</b> to change it — the photo is
        compressed automatically and the website updates immediately. <b>Use original</b> brings back the first photo.
      </p>
      {SLOT_GROUPS.map((group) => (
        <section key={group}>
          <h2 className="mb-4 font-heading text-xl font-extrabold text-navy">{group}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SLOTS.filter((s) => s.group === group).map((slot) => (
              <SlotCard key={slot.key} sb={sb} slot={slot} row={rows[slot.key]} onChanged={load} notify={notify} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function SlotCard({
  sb,
  slot,
  row,
  onChanged,
  notify,
}: {
  sb: SupabaseClient
  slot: Slot
  row?: Row
  onChanged: () => Promise<void>
  notify: Notify
}) {
  const [busy, setBusy] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    try {
      const report = await replaceSlot(sb, slot.key, file, row?.path)
      notify('ok', `Updated: ${slot.label} (${report})`)
      await onChanged()
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setBusy(false)
    }
  }

  async function reset() {
    if (!window.confirm('Go back to the original image for this spot?')) return
    setBusy(true)
    try {
      await resetSlot(sb, slot.key, row?.path)
      notify('ok', `Original image restored: ${slot.label}`)
      await onChanged()
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Could not reset')
    } finally {
      setBusy(false)
    }
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm">
      <div className="relative flex aspect-video items-center justify-center bg-[repeating-conic-gradient(#e5e7eb_0%_25%,#fff_0%_50%)] bg-[length:16px_16px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={row?.url || slot.fallback} alt={slot.label} className="max-h-full max-w-full object-contain" />
        {row && (
          <span className="absolute left-2 top-2 rounded bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
            Changed
          </span>
        )}
        {busy && (
          <span className="absolute inset-0 flex items-center justify-center bg-white/70">
            <Loader2 className="size-7 animate-spin text-primary" aria-label="Working" />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-sm font-bold text-navy">{slot.label}</h3>
          {slot.hint && <p className="mt-0.5 text-xs text-muted-foreground">Best size: {slot.hint}</p>}
        </div>
        <div className="mt-auto flex gap-2">
          <input ref={input} type="file" accept="image/*" hidden onChange={onFile} />
          <button
            type="button"
            disabled={busy}
            onClick={() => input.current?.click()}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-navy px-3 py-2 text-sm font-bold text-white hover:bg-primary disabled:opacity-50"
          >
            <Upload className="size-4" aria-hidden /> Replace image
          </button>
          {row && (
            <button
              type="button"
              disabled={busy}
              onClick={reset}
              title="Use original image"
              aria-label="Use original image"
              className="rounded-md border border-border px-3 py-2 text-muted-foreground hover:bg-muted disabled:opacity-50"
            >
              <RotateCcw className="size-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
