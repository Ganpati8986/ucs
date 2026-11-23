'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { DownloadCloud, Loader2, Trash2, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PhotoRow } from '@/lib/site-images'
import { addPhoto, deletePhoto, importDefaults, updateCaption } from './admin-api'
import type { Notify } from './dashboard'

type Props = {
  sb: SupabaseClient
  notify: Notify
  heading: string
  help: string
  categories: { id: string; title: string }[]
  defaults: { category: string; url: string; caption: string }[]
  captions?: boolean
}

export function PhotoManager({ sb, notify, heading, help, categories, defaults, captions }: Props) {
  const [rows, setRows] = useState<PhotoRow[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [active, setActive] = useState(categories[0].id)
  const [caption, setCaption] = useState('')
  const input = useRef<HTMLInputElement>(null)

  const ids = categories.map((c) => c.id)
  const idsKey = ids.join('|')

  const load = useCallback(async () => {
    const { data, error } = await sb
      .from('gallery_photos')
      .select('*')
      .in('category', idsKey.split('|'))
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
    const list = error ? [] : (data as PhotoRow[])
    if (error) notify('err', `Could not load photos: ${error.message}`)
    else setRows(list)
    setLoading(false)
    return list
  }, [sb, notify, idsKey])

  useEffect(() => {
    load()
  }, [load])

  const mine = rows.filter((r) => r.category === active)

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    e.target.value = ''
    if (!files.length) return
    setBusy(true)
    let done = 0
    // Name shown under the photo on the website: typed name, else the category title (never the file name).
    const photoCaption = captions ? caption.trim() || categories.find((c) => c.id === active)?.title || '' : ''
    try {
      // First upload: bring the built-in photos into the database so they are not lost from the site.
      let base = rows
      if (base.length === 0) {
        await importDefaults(sb, defaults)
        base = await load()
      }
      let last = Math.max(-1, ...base.filter((r) => r.category === active).map((r) => r.sort_order))
      for (const f of files) {
        await addPhoto(sb, active, f, ++last, photoCaption)
        done++
      }
      notify('ok', `${done} photo${done > 1 ? 's' : ''} uploaded`)
      setCaption('')
    } catch (err) {
      notify('err', `${done} uploaded, then failed: ${err instanceof Error ? err.message : 'error'}`)
    } finally {
      await load()
      setBusy(false)
    }
  }

  async function remove(row: PhotoRow) {
    if (!window.confirm('Delete this photo from the website?')) return
    setBusy(true)
    try {
      await deletePhoto(sb, row)
      notify('ok', 'Photo deleted')
      await load()
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Could not delete')
    } finally {
      setBusy(false)
    }
  }

  async function saveCaption(row: PhotoRow, caption: string) {
    if (caption === row.caption) return
    try {
      await updateCaption(sb, row.id, caption)
      setRows((rs) => rs.map((r) => (r.id === row.id ? { ...r, caption } : r)))
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Could not save caption')
    }
  }

  async function runImport() {
    setBusy(true)
    try {
      await importDefaults(sb, defaults)
      notify('ok', 'Current website photos imported — you can now edit or delete them')
      await load()
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Import failed')
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <Loader2 className="mx-auto mt-10 size-8 animate-spin text-primary" aria-label="Loading" />

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-2xl font-extrabold text-navy">{heading}</h2>
        <p className="mt-1 max-w-3xl text-muted-foreground">{help}</p>
      </div>

      {rows.length === 0 && (
        <div className="flex flex-col items-start gap-3 rounded-xl border-2 border-dashed border-primary/60 bg-white p-5">
          <p className="text-sm text-foreground">
            The website is currently showing its <b>original built-in photos</b>. Click import to edit or delete them
            from here. (Uploading a new photo also imports them automatically.)
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={runImport}
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-navy disabled:opacity-50"
          >
            <DownloadCloud className="size-4" aria-hidden /> Import current photos
          </button>
        </div>
      )}

      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-bold transition-colors',
                active === c.id ? 'border-navy bg-navy text-white' : 'border-border bg-white text-navy hover:bg-white/60'
              )}
            >
              {c.title}
              <span className="ml-1.5 text-xs opacity-70">{rows.filter((r) => r.category === c.id).length}</span>
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3">
        {captions && (
          <label className="flex max-w-xl flex-col gap-1.5 text-xs font-bold text-navy">
            Photo name (shown under the photo)
            <input
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g. Annual Sports Day 2026"
              className="w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
            <span className="font-normal text-muted-foreground">
              Type the name first, then click Upload photos. The same name is used for all photos selected together.
              You can change any photo&apos;s name later in the box under it.
            </span>
          </label>
        )}
        <input ref={input} type="file" accept="image/*" multiple hidden onChange={onFiles} />
        <button
          type="button"
          disabled={busy}
          onClick={() => input.current?.click()}
          className="flex items-center gap-2 self-start rounded-md bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-primary disabled:opacity-50"
        >
          {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Upload className="size-4" aria-hidden />}
          Upload photos
        </button>
        <p className="text-xs text-muted-foreground">You can select many photos at once. They are compressed automatically.</p>
      </div>

      {mine.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-muted-foreground">
          {rows.length === 0 ? 'No photos in the database yet.' : 'No photos in this category yet — upload some above.'}
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((row) => (
            <li key={row.id} className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={row.url} alt={row.caption} loading="lazy" className="h-full w-full object-cover" />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => remove(row)}
                  aria-label="Delete photo"
                  className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-red-600 text-white shadow hover:bg-red-700 disabled:opacity-50"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              {captions && (
                <div className="p-3">
                  <input
                    defaultValue={row.caption}
                    onBlur={(e) => saveCaption(row, e.target.value.trim())}
                    placeholder="Caption"
                    aria-label="Photo caption"
                    className="w-full rounded-md border border-input px-2.5 py-1.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
