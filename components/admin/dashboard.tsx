'use client'

import { useCallback, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { CheckCircle2, AlertCircle, ExternalLink, FileText, ImageIcon, LogOut, Images, Trophy } from 'lucide-react'
import { getSupabase } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { defaultGalleryCategories, defaultAchieverImages } from '@/lib/gallery-data'
import { SlotGrid } from './slot-grid'
import { DocGrid } from './doc-grid'
import { PhotoManager } from './photo-manager'

export type Notify = (kind: 'ok' | 'err', text: string) => void
type Tab = 'slots' | 'gallery' | 'achievers' | 'documents'

const tabs: { id: Tab; label: string; icon: typeof ImageIcon }[] = [
  { id: 'slots', label: 'Website Images', icon: ImageIcon },
  { id: 'gallery', label: 'Photo Gallery', icon: Images },
  { id: 'achievers', label: 'Achievers (Home)', icon: Trophy },
  { id: 'documents', label: 'Documents (PDF)', icon: FileText },
]

const galleryDefaults = defaultGalleryCategories.flatMap((c) =>
  c.photos.map((p) => ({ category: c.id, url: p.src, caption: p.caption }))
)
const achieverDefaults = defaultAchieverImages.map((url) => ({ category: 'achievers', url, caption: '' }))

export function AdminDashboard({ session }: { session: Session }) {
  const sb = getSupabase()!
  const [tab, setTab] = useState<Tab>('slots')
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)

  const notify: Notify = useCallback((kind, text) => setMsg({ kind, text }), [])

  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(null), 7000)
    return () => clearTimeout(t)
  }, [msg])

  return (
    <div className="min-h-screen bg-muted">
      <header className="sticky top-0 z-30 border-b border-border bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div>
            <p className="font-heading text-lg font-extrabold leading-tight">Website Admin</p>
            <p className="text-xs text-white/70">{session.user.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-md border border-white/30 px-3 py-2 text-sm font-medium hover:bg-white hover:text-navy"
            >
              <ExternalLink className="size-4" aria-hidden /> View site
            </a>
            <button
              type="button"
              onClick={() => sb.auth.signOut()}
              className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-bold text-primary-foreground hover:bg-white hover:text-navy"
            >
              <LogOut className="size-4" aria-hidden /> Logout
            </button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4" aria-label="Admin sections">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                'flex shrink-0 items-center gap-2 border-b-4 px-4 py-3 text-sm font-bold transition-colors',
                tab === id ? 'border-primary text-white' : 'border-transparent text-white/60 hover:text-white'
              )}
            >
              <Icon className="size-4" aria-hidden /> {label}
            </button>
          ))}
        </nav>
      </header>

      {msg && (
        <div className="fixed inset-x-0 top-28 z-40 flex justify-center px-4" role="status">
          <div
            className={cn(
              'flex max-w-xl items-center gap-2 rounded-md px-4 py-3 text-sm font-medium shadow-lg',
              msg.kind === 'ok' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
            )}
          >
            {msg.kind === 'ok' ? <CheckCircle2 className="size-5 shrink-0" /> : <AlertCircle className="size-5 shrink-0" />}
            {msg.text}
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-8">
        {tab === 'slots' && <SlotGrid sb={sb} notify={notify} />}
        {tab === 'documents' && <DocGrid sb={sb} notify={notify} />}
        {tab === 'gallery' && (
          <PhotoManager
            sb={sb}
            notify={notify}
            heading="Photo Gallery"
            help="Photos shown on the Gallery → Photos page. Pick a category, then upload new photos or delete old ones."
            categories={defaultGalleryCategories.map((c) => ({ id: c.id, title: c.title }))}
            defaults={galleryDefaults}
            captions
          />
        )}
        {tab === 'achievers' && (
          <PhotoManager
            sb={sb}
            notify={notify}
            heading="Achievers carousel"
            help="Result / topper photos shown in the “Achievers” box on the home page. Upload a new set each year and delete the old ones."
            categories={[{ id: 'achievers', title: 'Achievers' }]}
            defaults={achieverDefaults}
          />
        )}
      </main>
    </div>
  )
}
