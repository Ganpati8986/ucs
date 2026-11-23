'use client'

import { useCallback, useEffect, useState } from 'react'
import { getSupabase } from './supabase'
import { disclosures, bookList, COMBINED_BOOK_LIST } from './disclosures'

/* PDF documents the client can replace from /admin → Documents.
   Built from lib/disclosures.ts (Mandatory Disclosure + Book Lists), so there is one list to maintain. */

export const docKey = (file: string) => {
  let f = file
  try {
    f = decodeURIComponent(file)
  } catch {}
  return f
    .replace(/^\/documents\//, '')
    .replace(/\.pdf$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export type DocSlot = { key: string; label: string; group: string; fallback: string }

export const DOC_SLOTS: DocSlot[] = [
  ...disclosures.flatMap((c) =>
    c.documents.map((d) => ({
      key: docKey(d.file),
      label: d.title,
      group: `Mandatory Disclosure — ${c.category}`,
      fallback: d.file,
    }))
  ),
  { key: docKey(COMBINED_BOOK_LIST), label: 'Books List 2026-2027 (full session)', group: 'Book Lists', fallback: COMBINED_BOOK_LIST },
  ...bookList.map((b) => ({ key: docKey(b.file), label: `${b.label} book list`, group: 'Book Lists', fallback: b.file })),
]

export const DOC_GROUPS = Array.from(new Set(DOC_SLOTS.map((s) => s.group)))

let docMap: Record<string, string> = {}
let loadedOnce = false
let loading: Promise<void> | null = null
const listeners = new Set<() => void>()

function loadDocs(): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) return Promise.resolve()
  if (loadedOnce) return Promise.resolve()
  if (loading) return loading
  loading = Promise.resolve(supabase.from('site_documents').select('slot,url'))
    .then(({ data, error }) => {
      if (error || !data) return
      docMap = Object.fromEntries(data.map((r: { slot: string; url: string }) => [r.slot, r.url]))
      loadedOnce = true
      listeners.forEach((l) => l())
    })
    .catch(() => {})
    .finally(() => {
      loading = null
    })
  return loading
}

/**
 * `file(path)` → the admin-uploaded PDF for that document, or the original path.
 * `dl(path, name)` → link that makes the browser download the file with a proper name.
 */
export function useDocs() {
  const [, force] = useState(0)

  useEffect(() => {
    const l = () => force((n) => n + 1)
    listeners.add(l)
    loadDocs()
    return () => {
      listeners.delete(l)
    }
  }, [])

  const file = useCallback((path: string) => docMap[docKey(path)] || path, [])

  const dl = useCallback(
    (path: string, name: string) => {
      const u = file(path)
      if (!u.startsWith('http')) return u // local file: the `download` attribute works
      const fileName = /\.pdf$/i.test(name) ? name : `${name}.pdf`
      return `${u}${u.includes('?') ? '&' : '?'}download=${encodeURIComponent(fileName)}`
    },
    [file]
  )

  return { file, dl }
}
