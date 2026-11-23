/**
 * Compress an image in the browser before upload (saves Supabase storage + makes the site faster).
 * Resizes to maxSize on the longest side and re-encodes as WebP (keeps transparency, e.g. logo).
 */
export type Compressed = { blob: Blob; ext: string; before: number; after: number }

export async function compressImage(file: File, maxSize = 1920, quality = 0.82): Promise<Compressed> {
  if (!file.type.startsWith('image/')) throw new Error('Please select an image file (JPG, PNG, WEBP).')

  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const w = Math.round(bitmap.width * scale)
  const h = Math.round(bitmap.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Image processing is not supported in this browser.')
  ctx.drawImage(bitmap, 0, 0, w, h)
  bitmap.close()

  let blob = await toBlob(canvas, 'image/webp', quality)
  let ext = 'webp'
  if (!blob || blob.type !== 'image/webp') {
    blob = await toBlob(canvas, 'image/jpeg', quality)
    ext = 'jpg'
  }
  if (!blob) throw new Error('Could not compress the image.')

  // Never make the file bigger than the original.
  if (blob.size >= file.size && scale === 1) {
    return { blob: file, ext: file.name.split('.').pop()?.toLowerCase() || 'jpg', before: file.size, after: file.size }
  }
  return { blob, ext, before: file.size, after: blob.size }
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality))
}

export function formatSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`
}
