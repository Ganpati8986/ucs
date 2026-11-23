'use client'

import { useEffect, useState } from 'react'
import { getSupabase } from './supabase'

/* ============================================================
   REPLACEABLE IMAGE SLOTS
   Every fixed image on the website has a slot key. The admin panel
   lets the client replace any slot; until replaced, `fallback`
   (the original file in /public/images) is shown.
============================================================ */

export type Slot = { key: string; label: string; group: string; fallback: string; hint?: string }

export const SLOT_GROUPS = ['Home — Hero Slider', 'Home — Sections', 'Pages', 'Logo'] as const

export const SLOTS: Slot[] = [
  // Hero slider
  { key: 'hero-1', group: 'Home — Hero Slider', label: 'Slide 1 — Shaping Futures with Purpose', fallback: '/images/sch.png', hint: 'Wide photo, 1920×800' },
  { key: 'hero-2', group: 'Home — Hero Slider', label: 'Slide 2 — Learning Beyond the Classroom', fallback: '/images/img.jpg', hint: 'Wide photo, 1920×800' },
  { key: 'hero-3', group: 'Home — Hero Slider', label: 'Slide 3 — Inspiring Curious Young Minds', fallback: '/images/img3.jpg', hint: 'Wide photo, 1920×800' },
  { key: 'hero-4', group: 'Home — Hero Slider', label: 'Slide 4 — Building Character for Life', fallback: '/images/img2.jpg', hint: 'Wide photo, 1920×800' },
  { key: 'hero-5', group: 'Home — Hero Slider', label: 'Slide 5 — Discover. Learn. Achieve.', fallback: '/images/img8.jpg', hint: 'Wide photo, 1920×800' },
  { key: 'hero-6', group: 'Home — Hero Slider', label: 'Slide 6 — Growing Together', fallback: '/images/img6.jpg', hint: 'Wide photo, 1920×800' },

  // Home sections
  { key: 'announcement-1', group: 'Home — Sections', label: 'Recent Announcements — thumbnail', fallback: '/images/3.png', hint: 'Square' },
  { key: 'about-image', group: 'Home — Sections', label: 'About section photo', fallback: '/images/img.jpg', hint: 'Landscape 720×520' },
  { key: 'growth-1', group: 'Home — Sections', label: 'Growth carousel — image 1 (Top students)', fallback: '/images/topstudents1.png' },
  { key: 'growth-2', group: 'Home — Sections', label: 'Growth carousel — image 2 (Top students)', fallback: '/images/topstudents2.png' },
  { key: 'home-facility-extra', group: 'Home — Sections', label: 'Facilities card — Extra-Curricular', fallback: '/images/img13.jpeg', hint: 'Landscape 4:3' },
  { key: 'home-facility-sports', group: 'Home — Sections', label: 'Facilities card — Sports', fallback: '/images/img11.jpeg', hint: 'Landscape 4:3' },
  { key: 'home-facility-co', group: 'Home — Sections', label: 'Facilities card — Co-Curricular', fallback: '/images/img14.jpeg', hint: 'Landscape 4:3' },
  { key: 'home-facility-transport', group: 'Home — Sections', label: 'Facilities card — Transportation', fallback: '/images/trans.png', hint: 'Landscape 4:3' },
  { key: 'admission-popup', group: 'Home — Sections', label: 'Admission popup — side image', fallback: '/images/7.png', hint: 'Portrait / square' },

  // Pages
  { key: 'page-banner', group: 'Pages', label: 'Top banner image (all inner pages)', fallback: '/images/sch.png', hint: 'Wide photo' },
  { key: 'principal-photo', group: 'Pages', label: 'Principal photo (Principal Message page)', fallback: '/images/nirmala.png', hint: 'Square' },
  { key: 'facility-sports', group: 'Pages', label: 'Facility page — Sports', fallback: '/images/3.png', hint: 'Landscape 16:9' },
  { key: 'facility-co-curricular', group: 'Pages', label: 'Facility page — Co-Curricular', fallback: '/images/7.png', hint: 'Landscape 16:9' },
  { key: 'facility-extra-curricular', group: 'Pages', label: 'Facility page — Extra-Curricular', fallback: '/images/fr.png', hint: 'Landscape 16:9' },
  { key: 'facility-transportation', group: 'Pages', label: 'Facility page — Transportation', fallback: '/images/trans.png', hint: 'Landscape 16:9' },
  { key: 'video-1', group: 'Pages', label: 'Video Gallery thumbnail — Campus Tour', fallback: '/images/sch.png', hint: 'Landscape 16:9' },
  { key: 'video-2', group: 'Pages', label: 'Video Gallery thumbnail — Annual Sports Meet', fallback: '/images/3.png', hint: 'Landscape 16:9' },
  { key: 'video-3', group: 'Pages', label: 'Video Gallery thumbnail — Science Exhibition', fallback: '/images/7.png', hint: 'Landscape 16:9' },
  { key: 'video-4', group: 'Pages', label: 'Video Gallery thumbnail — Annual Day', fallback: '/images/fr.png', hint: 'Landscape 16:9' },

  // Logo
  { key: 'logo', group: 'Logo', label: 'School logo (header & footer)', fallback: '/images/logo.png', hint: 'Square PNG, transparent background' },
]

/* ============================================================
   RUNTIME LOADER — fetches slot overrides once per page load
============================================================ */

type SlotMap = Record<string, string>

let slotMap: SlotMap = {}
let loadedOnce = false
let loading: Promise<void> | null = null
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((l) => l())
}

export function loadSiteImages(force = false): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) return Promise.resolve()
  if (loadedOnce && !force) return Promise.resolve()
  if (loading && !force) return loading

  loading = Promise.resolve(supabase.from('site_images').select('slot,url'))
    .then(({ data, error }) => {
      if (error || !data) return
      slotMap = Object.fromEntries(data.map((r: { slot: string; url: string }) => [r.slot, r.url]))
      loadedOnce = true
      notify()
    })
    .catch(() => {})
    .finally(() => {
      loading = null
    })
  return loading
}

/** URL for a slot: the admin-uploaded image if there is one, otherwise the original local file. */
export function useSlotUrl(slot: string, fallback: string) {
  const [, force] = useState(0)

  useEffect(() => {
    const l = () => force((n) => n + 1)
    listeners.add(l)
    loadSiteImages()
    return () => {
      listeners.delete(l)
    }
  }, [])

  return slotMap[slot] || fallback
}

/* ============================================================
   DYNAMIC PHOTO LISTS (gallery + achievers)
============================================================ */

export type PhotoRow = {
  id: string
  category: string
  caption: string
  url: string
  path: string | null
  sort_order: number
}

/** Returns rows for the given categories, or null while loading / when Supabase has none (=> use built-in defaults). */
export function usePhotoRows(categories: string[]) {
  const [rows, setRows] = useState<PhotoRow[] | null>(null)
  const key = categories.join('|')

  useEffect(() => {
    const supabase = getSupabase()
    if (!supabase) return
    let cancelled = false
    Promise.resolve(
      supabase
        .from('gallery_photos')
        .select('*')
        .in('category', key.split('|'))
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true })
    )
      .then(({ data, error }) => {
        if (cancelled || error || !data || data.length === 0) return
        setRows(data as PhotoRow[])
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [key])

  return rows
}
