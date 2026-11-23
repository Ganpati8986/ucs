'use client'

import { usePathname } from 'next/navigation'
import { Header } from './header'
import { Footer } from './footer'
import { WhatsAppButton } from './whatsapp-button'
import { AdmissionPopup } from './admission-popup'

/** Site header/footer/popup — hidden on the /admin panel. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? ''
  if (pathname.startsWith('/admin')) return <main>{children}</main>

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
      <AdmissionPopup />
    </>
  )
}
