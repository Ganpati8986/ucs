'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { ExternalLink, FileText, Loader2, RotateCcw, Upload } from 'lucide-react'
import { DOC_GROUPS, DOC_SLOTS, type DocSlot } from '@/lib/site-documents'
import { replaceDoc, resetDoc } from './admin-api'
import type { Notify } from './dashboard'

type Row = { slot: string; url: string; path: string; updated_at: string }

export function DocGrid({ sb, notify }: { sb: SupabaseClient; notify: Notify }) {
  const [rows, setRows] = useState<Record<string, Row>>({})
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    const { data, error } = await sb.from('site_documents').select('slot,url,path,updated_at')
    if (error) notify('err', `Could not load documents: ${error.message}`)
    else setRows(Object.fromEntries((data as Row[]).map((r) => [r.slot, r])))
    setLoading(false)
  }, [sb, notify])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <Loader2 className="mx-auto mt-10 size-8 animate-spin text-primary" aria-label="Loading" />

  return (
    <div className="flex flex-col gap-10">
      <p className="max-w-3xl text-muted-foreground">
        Mandatory Disclosure documents and Book Lists. Click <b>Replace PDF</b> to upload the new file — the same
        View / Download buttons on the website then show the new PDF. Only PDF files, up to 20 MB.
      </p>
      {DOC_GROUPS.map((group) => (
        <section key={group} className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
          <h2 className="bg-navy px-5 py-3 font-heading text-lg font-extrabold text-white">{group}</h2>
          <ul className="divide-y">
            {DOC_SLOTS.filter((s) => s.group === group).map((slot) => (
              <DocRow key={slot.key} sb={sb} slot={slot} row={rows[slot.key]} onChanged={load} notify={notify} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function DocRow({
  sb,
  slot,
  row,
  onChanged,
  notify,
}: {
  sb: SupabaseClient
  slot: DocSlot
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
      const size = await replaceDoc(sb, slot.key, file, row?.path)
      notify('ok', `Updated: ${slot.label} (${size})`)
      await onChanged()
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setBusy(false)
    }
  }

  async function reset() {
    if (!window.confirm('Go back to the original PDF for this document?')) return
    setBusy(true)
    try {
      await resetDoc(sb, slot.key, row?.path)
      notify('ok', `Original PDF restored: ${slot.label}`)
      await onChanged()
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Could not reset')
    } finally {
      setBusy(false)
    }
  }

  return (
    <li className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
      <FileText className="hidden size-5 shrink-0 text-navy sm:block" aria-hidden />
      <div className="flex-1">
        <p className="font-medium text-navy">{slot.label}</p>
        <p className="text-xs text-muted-foreground">
          {row ? `Updated ${new Date(row.updated_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : 'Original file'}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {busy && <Loader2 className="size-5 animate-spin text-primary" aria-label="Working" />}
        <a
          href={row?.url || slot.fallback}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm font-medium text-navy hover:bg-muted"
        >
          <ExternalLink className="size-4" aria-hidden /> View
        </a>
        <input ref={input} type="file" accept="application/pdf,.pdf" hidden onChange={onFile} />
        <button
          type="button"
          disabled={busy}
          onClick={() => input.current?.click()}
          className="flex items-center gap-1.5 rounded-md bg-navy px-3 py-2 text-sm font-bold text-white hover:bg-primary disabled:opacity-50"
        >
          <Upload className="size-4" aria-hidden /> Replace PDF
        </button>
        {row && (
          <button
            type="button"
            disabled={busy}
            onClick={reset}
            title="Use original PDF"
            aria-label="Use original PDF"
            className="rounded-md border border-border px-3 py-2 text-muted-foreground hover:bg-muted disabled:opacity-50"
          >
            <RotateCcw className="size-4" />
          </button>
        )}
      </div>
    </li>
  )
}
