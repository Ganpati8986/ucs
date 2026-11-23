'use client'

import Image, { type ImageProps } from 'next/image'
import { useSlotUrl } from '@/lib/site-images'

/**
 * Drop-in replacement for next/image for any image the client may want to change from /admin.
 * Shows the uploaded image for `slot`, or `fallback` (the original file) if none was uploaded.
 */
export function SiteImage({
  slot,
  fallback,
  ...props
}: Omit<ImageProps, 'src'> & { slot: string; fallback: string }) {
  const src = useSlotUrl(slot, fallback)
  return <Image {...props} src={src} />
}
