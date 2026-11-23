import type { SupabaseClient } from '@supabase/supabase-js'
import { BUCKET } from '@/lib/supabase'
import { compressImage, formatSize } from '@/lib/compress'
import type { PhotoRow } from '@/lib/site-images'

const rand = () => Math.random().toString(36).slice(2, 8)

async function uploadFile(sb: SupabaseClient, path: string, blob: Blob) {
  const { error } = await sb.storage.from(BUCKET).upload(path, blob, {
    cacheControl: '31536000',
    contentType: blob.type || 'image/webp',
  })
  if (error) throw new Error(error.message)
  return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

async function removeFile(sb: SupabaseClient, path: string | null | undefined) {
  if (path) await sb.storage.from(BUCKET).remove([path])
}

/** Replace (or first-time set) the image of a slot. Returns a short size report. */
export async function replaceSlot(sb: SupabaseClient, slot: string, file: File, oldPath?: string) {
  const c = await compressImage(file, slot === 'logo' ? 800 : 1920)
  const path = `slots/${slot}-${Date.now()}.${c.ext}`
  const url = await uploadFile(sb, path, c.blob)
  const { error } = await sb.from('site_images').upsert({ slot, url, path, updated_at: new Date().toISOString() })
  if (error) {
    await removeFile(sb, path)
    throw new Error(error.message)
  }
  await removeFile(sb, oldPath)
  return `${formatSize(c.before)} → ${formatSize(c.after)}`
}

export async function resetSlot(sb: SupabaseClient, slot: string, path?: string) {
  const { error } = await sb.from('site_images').delete().eq('slot', slot)
  if (error) throw new Error(error.message)
  await removeFile(sb, path)
}

export async function addPhoto(sb: SupabaseClient, category: string, file: File, sortOrder: number, caption: string) {
  const c = await compressImage(file, 1600)
  const path = `gallery/${category}/${Date.now()}-${rand()}.${c.ext}`
  const url = await uploadFile(sb, path, c.blob)
  const { error } = await sb.from('gallery_photos').insert({ category, caption, url, path, sort_order: sortOrder })
  if (error) {
    await removeFile(sb, path)
    throw new Error(error.message)
  }
  return `${formatSize(c.before)} → ${formatSize(c.after)}`
}

export async function deletePhoto(sb: SupabaseClient, row: PhotoRow) {
  const { error } = await sb.from('gallery_photos').delete().eq('id', row.id)
  if (error) throw new Error(error.message)
  await removeFile(sb, row.path)
}

export async function updateCaption(sb: SupabaseClient, id: string, caption: string) {
  const { error } = await sb.from('gallery_photos').update({ caption }).eq('id', id)
  if (error) throw new Error(error.message)
}

/** Copy the website's built-in photos into the database so they can be edited/deleted from admin. */
export async function importDefaults(sb: SupabaseClient, items: { category: string; url: string; caption: string }[]) {
  const rows = items.map((it, i) => ({ ...it, path: null, sort_order: i }))
  const { error } = await sb.from('gallery_photos').insert(rows)
  if (error) throw new Error(error.message)
}

/* ---------- PDF documents (Mandatory Disclosure, Book Lists) ---------- */

const MAX_PDF_MB = 20

export async function replaceDoc(sb: SupabaseClient, slot: string, file: File, oldPath?: string) {
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
  if (!isPdf) throw new Error('Please select a PDF file.')
  if (file.size > MAX_PDF_MB * 1024 * 1024) {
    throw new Error(`PDF is ${formatSize(file.size)}. Please keep it under ${MAX_PDF_MB} MB (compress it at ilovepdf.com).`)
  }
  const path = `documents/${slot}-${Date.now()}.pdf`
  const url = await uploadFile(sb, path, new Blob([file], { type: 'application/pdf' }))
  const { error } = await sb.from('site_documents').upsert({ slot, url, path, updated_at: new Date().toISOString() })
  if (error) {
    await removeFile(sb, path)
    throw new Error(error.message)
  }
  await removeFile(sb, oldPath)
  return formatSize(file.size)
}

export async function resetDoc(sb: SupabaseClient, slot: string, path?: string) {
  const { error } = await sb.from('site_documents').delete().eq('slot', slot)
  if (error) throw new Error(error.message)
  await removeFile(sb, path)
}
