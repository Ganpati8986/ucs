// 'use client'

// import { useEffect, useState } from 'react'
// import Image from 'next/image'
// import { SiteImage } from '@/components/site/site-image'
// import { AnimatePresence, motion } from 'motion/react'
// import { Megaphone, Bell, Trophy, ChevronLeft, ChevronRight, Pin } from 'lucide-react'
// import { cn } from '@/lib/utils'
// import { usePhotoRows } from '@/lib/site-images'
// import { defaultAchieverImages } from '@/lib/gallery-data'

// /* ============================================================
//    DATA
// ============================================================ */

// const updates = [
//   {
//     text: 'Admission Open for Class Nursery to Class IX (Session 2026-27)',
//     href: '/admission',
//   },
// ]

// const announcements = [
//   {
//     date: '2026',
//     title: 'Admission Open for Class Nursery to Class IX (Session 2026-27)',
//     slot: 'announcement-1',
//     image: '/images/3.png',
//   },
//   //   {
//   //     date: '26 to 31-Dec-2025',
//   //     title: 'Winter break / Cold-wave closure',
//   //     image: '/images/announcements/winter-break.JPG',
//   //   },
//   //   {
//   //     date: '3-Jan-2026',
//   //     title: 'Regular school days (classes / exams)',
//   //     image: '/images/announcements/regular-day.JPG',
//   //   },
// ]

// const defaultAchievers = defaultAchieverImages.map((image) => ({ name: '', cls: '', image }))

// const achieverCategories = ['achievers']

// const EASE = [0.22, 1, 0.36, 1] as const

// /* ============================================================
//    SHARED CARD SHELL
// ============================================================ */

// function CardShell({
//   icon,
//   title,
//   headerClass,
//   children,
//   delay = 0,
// }: {
//   icon: React.ReactNode
//   title: string
//   headerClass: string
//   children: React.ReactNode
//   delay?: number
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: false, amount: 0.2 }}
//       transition={{ delay, duration: 0.7, ease: EASE }}
//       whileHover={{ y: -6, transition: { duration: 0.25, delay: 0 } }}
//       className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-shadow hover:shadow-xl"
//     >
//       <div
//         className={cn(
//           'flex items-center gap-2.5 px-5 py-4 font-heading text-lg font-bold text-white',
//           headerClass
//         )}
//       >
//         <motion.span
//           initial={{ scale: 0, rotate: -45 }}
//           whileInView={{ scale: 1, rotate: 0 }}
//           viewport={{ once: false }}
//           transition={{ delay: delay + 0.3, type: 'spring', stiffness: 260, damping: 15 }}
//           className="flex"
//         >
//           {icon}
//         </motion.span>
//         <span className="text-balance">{title}</span>
//       </div>
//       <div className="flex flex-1 flex-col">{children}</div>
//     </motion.div>
//   )
// }

// /* ============================================================
//    COLUMN 1 — LATEST UPDATES
// ============================================================ */

// function LatestUpdates() {
//   return (
//     <CardShell
//       icon={<Bell className="size-5 shrink-0" />}
//       title="Latest Updates"
//       headerClass="bg-gradient-to-r from-navy to-brand-blue"
//       delay={0}
//     >
//       <div className="flex flex-1 flex-col justify-between gap-6 p-5">
//         <ul className="space-y-4">
//           {updates.map((u, i) => (
//             <motion.li
//               key={i}
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: false }}
//               transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: EASE }}
//               className="flex gap-3"
//             >
//               <motion.span
//                 animate={{ rotate: [0, -12, 12, 0] }}
//                 transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
//                 className="mt-0.5 flex"
//               >
//                 <Pin className="size-5 shrink-0 text-primary" />
//               </motion.span>
//               <p className="text-sm font-medium leading-relaxed text-foreground">
//                 {u.text}
//               </p>
//             </motion.li>
//           ))}
//         </ul>

//         <motion.a
//           href={updates[0]?.href ?? '#'}
//           initial={{ opacity: 0, x: 20 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: false }}
//           transition={{ delay: 0.5, duration: 0.5 }}
//           className="group inline-flex w-fit items-center gap-1 self-end text-sm font-bold text-primary hover:underline"
//         >
//           More{' '}
//           <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
//         </motion.a>
//       </div>
//     </CardShell>
//   )
// }

// /* ============================================================
//    COLUMN 2 — RECENT ANNOUNCEMENTS
// ============================================================ */

// function RecentAnnouncements() {
//   return (
//     <CardShell
//       icon={<Megaphone className="size-5 shrink-0" />}
//       title="Recent Announcements"
//       headerClass="bg-gradient-to-r from-primary to-orange-500"
//       delay={0.15}
//     >
//       <ul className="divide-y divide-border/60 p-2">
//         {announcements.map((a, i) => (
//           <motion.li
//             key={i}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: false }}
//             transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: EASE }}
//             className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
//           >
//             <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border">
//               <SiteImage slot={a.slot} fallback={a.image} alt="" fill className="object-cover" sizes="56px" />
//             </div>
//             <div className="min-w-0">
//               <p className="text-xs font-bold text-primary">{a.date}</p>
//               <p className="truncate text-sm font-medium text-foreground">{a.title}</p>
//             </div>
//           </motion.li>
//         ))}
//       </ul>
//     </CardShell>
//   )
// }

// /* ============================================================
//    COLUMN 3 — ACHIEVERS CAROUSEL
// ============================================================ */

// function AchieversCarousel() {
//   const [index, setIndex] = useState(0)
//   const rows = usePhotoRows(achieverCategories)
//   const achievers = rows
//     ? rows.map((r) => ({ name: r.caption, cls: '', image: r.url }))
//     : defaultAchievers

//   const total = achievers.length

//   useEffect(() => {
//     if (total < 2) return
//     const id = setInterval(() => setIndex((i) => (i + 1) % total), 5000)
//     return () => clearInterval(id)
//   }, [total])

//   const go = (dir: number) => setIndex((i) => (i + dir + total) % total)
//   const current = achievers[index % total]

//   return (
//     <CardShell
//       icon={<Trophy className="size-5 shrink-0" />}
//       title="Achievers @ 2025 (Class - X)"
//       headerClass="bg-gradient-to-r from-navy via-blue-600 to-white"
//       delay={0.3}
//     >
//       <div className="relative flex flex-1 flex-col items-center justify-center gap-4 bg-secondary/40 p-6">
//         <button
//           type="button"
//           onClick={() => go(-1)}
//           aria-label="Previous achiever"
//           className="absolute left-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
//         >
//           <ChevronLeft className="size-5" />
//         </button>

//         <div className="relative aspect-[4/5] w-40">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, x: 40, scale: 0.9 }}
//               animate={{ opacity: 1, x: 0, scale: 1 }}
//               exit={{ opacity: 0, x: -40, scale: 0.9 }}
//               transition={{ duration: 0.4, ease: EASE }}
//               className="absolute inset-0 overflow-hidden rounded-xl border-4 border-white shadow-lg"
//             >
//               <Image
//                 src={current.image}
//                 alt={current.name || `Achiever ${index + 1}`}
//                 fill
//                 className="object-cover"
//                 sizes="160px"
//               />
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         <button
//           type="button"
//           onClick={() => go(1)}
//           aria-label="Next achiever"
//           className="absolute right-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
//         >
//           <ChevronRight className="size-5" />
//         </button>

//         <div className="flex gap-1.5">
//           {achievers.map((a, i) => (
//             <button
//               key={i}
//               type="button"
//               onClick={() => setIndex(i)}
//               aria-label={`Go to achiever ${i + 1}`}
//               className={cn(
//                 'h-1.5 rounded-full transition-all',
//                 i === index ? 'w-6 bg-primary' : 'w-1.5 bg-navy/30'
//               )}
//             />
//           ))}
//         </div>
//       </div>
//     </CardShell>
//   )
// }

// /* ============================================================
//    EXPORT — THREE-COLUMN SECTION
// ============================================================ */

// export function HomeHighlights() {
//   return (
//     <section className="mx-auto max-w-7xl overflow-x-clip px-6 py-14 md:px-20">
//       <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//         <LatestUpdates />
//         <RecentAnnouncements />
//         <AchieversCarousel />
//       </div>
//     </section>
//   )
// }


// 'use client'

// import { useEffect, useState } from 'react'
// import Image from 'next/image'
// import { SiteImage } from '@/components/site/site-image'
// import { AnimatePresence, motion } from 'motion/react'
// import {
//   Megaphone,
//   Bell,
//   Trophy,
//   ChevronLeft,
//   ChevronRight,
//   Pin,
//   Eye,
//   Download,
// } from 'lucide-react'
// import { cn } from '@/lib/utils'
// import { usePhotoRows } from '@/lib/site-images'
// import { defaultAchieverImages } from '@/lib/gallery-data'

// /* ============================================================
//    DATA
//    PDF files ko yahan rakhein:
//    public/documents/admission-2027-28.pdf
//    public/documents/admission-2027-28-hindi.pdf (optional)
// ============================================================ */

// type Badge = 'new' | 'important'

// type UpdateItem = {
//   text: string
//   details?: string[]
//   href: string
//   badges?: Badge[]
//   isPdf?: boolean
// }

// type AnnouncementItem = {
//   date: string
//   title: string
//   summary?: string
//   slot: string
//   image: string
//   href: string
//   badges?: Badge[]
//   isPdf?: boolean
// }

// const updates: UpdateItem[] = [
//   {
//     text: 'Admission Open for Class Nursery to Class IX (Session 2027-28)',
//     details: [
//       'Admission form: Rs. 500/- from the Fee Counter (9:00 a.m. to 2:00 p.m.)',
//       'Entrance Test: 13/02/2027 (Saturday) at 12:30 p.m.',
//       'Result: 20/02/2027 (Saturday)',
//       'Admission dates: 22, 23 & 24/02/2027 (9:00 a.m. to 1:30 p.m.)',
//     ],
//     href: '/documents/notice.pdf',
//     badges: ['new', 'important'],
//     isPdf: true,
//   },
// ]

// const announcements: AnnouncementItem[] = [
//   {
//     date: '02-Dec-2026',
//     title: 'Admission Notice 2027-28: Class Nursery to Class IX',
//     summary:
//       'Parents/guardians may collect the admission form (Rs. 500/-) from the Fee Counter. Entrance test on 13/02/2027 for Nursery, LKG, UKG and Std. I to IX. Transfer Certificate is required at the time of admission; Birth Certificate is required for Nursery, LKG & UKG. Admission fee: Rs. 5000/-. Nursery students get a free pair of socks, belt and tie.',
//     slot: 'announcement-1',
//     image: '/images/3.png',
//     href: '/documents/notice.pdf',
//     badges: ['new', 'important'],
//     isPdf: true,
//   },
//   //   {
//   //     date: '26 to 31-Dec-2025',
//   //     title: 'Winter break / Cold-wave closure',
//   //     slot: 'announcement-2',
//   //     image: '/images/announcements/winter-break.JPG',
//   //     href: '/documents/winter-break.pdf',
//   //     badges: ['new'],
//   //   },
// ]

// const defaultAchievers = defaultAchieverImages.map((image) => ({ name: '', cls: '', image }))

// const achieverCategories = ['achievers']

// const EASE = [0.22, 1, 0.36, 1] as const

// /* ============================================================
//    BADGES (NEW / IMPORTANT)
// ============================================================ */

// function Badges({ badges }: { badges?: Badge[] }) {
//   if (!badges?.length) return null
//   return (
//     <span className="inline-flex shrink-0 items-center gap-1">
//       {badges.includes('new') && (
//         <motion.span
//           animate={{ scale: [1, 1.12, 1] }}
//           transition={{ duration: 1.2, repeat: Infinity }}
//           className="rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
//         >
//           New
//         </motion.span>
//       )}
//       {badges.includes('important') && (
//         <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
//           Important
//         </span>
//       )}
//     </span>
//   )
// }

// function ActionButtons({ href, isPdf }: { href: string; isPdf?: boolean }) {
//   return (
//     <div className="flex items-center gap-2">
//       <a
//         href={href}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:opacity-90"
//       >
//         <Eye className="size-3.5" /> View
//       </a>
//       {isPdf && (
//         <a
//           href={href}
//           download
//           className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
//         >
//           <Download className="size-3.5" /> PDF
//         </a>
//       )}
//     </div>
//   )
// }

// /* ============================================================
//    SHARED CARD SHELL
// ============================================================ */

// function CardShell({
//   icon,
//   title,
//   headerClass,
//   children,
//   delay = 0,
// }: {
//   icon: React.ReactNode
//   title: string
//   headerClass: string
//   children: React.ReactNode
//   delay?: number
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: false, amount: 0.2 }}
//       transition={{ delay, duration: 0.7, ease: EASE }}
//       whileHover={{ y: -6, transition: { duration: 0.25, delay: 0 } }}
//       className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-shadow hover:shadow-xl"
//     >
//       <div
//         className={cn(
//           'flex items-center gap-2.5 px-5 py-4 font-heading text-lg font-bold text-white',
//           headerClass
//         )}
//       >
//         <motion.span
//           initial={{ scale: 0, rotate: -45 }}
//           whileInView={{ scale: 1, rotate: 0 }}
//           viewport={{ once: false }}
//           transition={{ delay: delay + 0.3, type: 'spring', stiffness: 260, damping: 15 }}
//           className="flex"
//         >
//           {icon}
//         </motion.span>
//         <span className="text-balance">{title}</span>
//       </div>
//       <div className="flex flex-1 flex-col">{children}</div>
//     </motion.div>
//   )
// }

// /* ============================================================
//    COLUMN 1 — LATEST UPDATES
// ============================================================ */

// function LatestUpdates() {
//   return (
//     <CardShell
//       icon={<Bell className="size-5 shrink-0" />}
//       title="Latest Updates"
//       headerClass="bg-gradient-to-r from-navy to-brand-blue"
//       delay={0}
//     >
//       <div className="flex flex-1 flex-col justify-between gap-6 p-5">
//         <ul className="space-y-4">
//           {updates.map((u, i) => (
//             <motion.li
//               key={i}
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: false }}
//               transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: EASE }}
//               className="flex gap-3"
//             >
//               <motion.span
//                 animate={{ rotate: [0, -12, 12, 0] }}
//                 transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
//                 className="mt-0.5 flex"
//               >
//                 <Pin className="size-5 shrink-0 text-primary" />
//               </motion.span>

//               <div className="min-w-0 flex-1 space-y-2.5">
//                 <Badges badges={u.badges} />
//                 <p className="text-sm font-semibold leading-relaxed text-foreground">
//                   {u.text}
//                 </p>
//                 {u.details && (
//                   <ul className="space-y-1.5 text-[13px] leading-snug text-muted-foreground">
//                     {u.details.map((d, k) => (
//                       <li key={k} className="flex gap-2">
//                         <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
//                         <span>{d}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//                 <ActionButtons href={u.href} isPdf={u.isPdf} />
//               </div>
//             </motion.li>
//           ))}
//         </ul>

//         <motion.a
//           href="/admission"
//           initial={{ opacity: 0, x: 20 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: false }}
//           transition={{ delay: 0.5, duration: 0.5 }}
//           className="group inline-flex w-fit items-center gap-1 self-end text-sm font-bold text-primary hover:underline"
//         >
//           More{' '}
//           <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
//         </motion.a>
//       </div>
//     </CardShell>
//   )
// }

// /* ============================================================
//    COLUMN 2 — RECENT ANNOUNCEMENTS
// ============================================================ */

// function RecentAnnouncements() {
//   return (
//     <CardShell
//       icon={<Megaphone className="size-5 shrink-0" />}
//       title="Recent Announcements"
//       headerClass="bg-gradient-to-r from-primary to-orange-500"
//       delay={0.15}
//     >
//       <ul className="divide-y divide-border/60 p-2">
//         {announcements.map((a, i) => (
//           <motion.li
//             key={i}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: false }}
//             transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: EASE }}
//             className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
//           >
//             <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border">
//               <SiteImage
//                 slot={a.slot}
//                 fallback={a.image}
//                 alt=""
//                 fill
//                 className="object-cover"
//                 sizes="64px"
//               />
//             </div>

//             <div className="min-w-0 flex-1 space-y-2">
//               <div className="flex flex-wrap items-center gap-2">
//                 <p className="text-xs font-bold text-primary">{a.date}</p>
//                 <Badges badges={a.badges} />
//               </div>
//               <p className="text-sm font-semibold leading-snug text-foreground">{a.title}</p>
//               {a.summary && (
//                 <p className="text-[13px] leading-snug text-muted-foreground">{a.summary}</p>
//               )}
//               <ActionButtons href={a.href} isPdf={a.isPdf} />
//             </div>
//           </motion.li>
//         ))}
//       </ul>
//     </CardShell>
//   )
// }

// /* ============================================================
//    COLUMN 3 — ACHIEVERS CAROUSEL
// ============================================================ */

// function AchieversCarousel() {
//   const [index, setIndex] = useState(0)
//   const rows = usePhotoRows(achieverCategories)
//   const achievers = rows
//     ? rows.map((r) => ({ name: r.caption, cls: '', image: r.url }))
//     : defaultAchievers

//   const total = achievers.length

//   useEffect(() => {
//     if (total < 2) return
//     const id = setInterval(() => setIndex((i) => (i + 1) % total), 5000)
//     return () => clearInterval(id)
//   }, [total])

//   const go = (dir: number) => setIndex((i) => (i + dir + total) % total)
//   const current = achievers[index % total]

//   return (
//     <CardShell
//       icon={<Trophy className="size-5 shrink-0" />}
//       title="Achievers @ 2025 (Class - X)"
//       headerClass="bg-gradient-to-r from-navy via-blue-600 to-white"
//       delay={0.3}
//     >
//       <div className="relative flex flex-1 flex-col items-center justify-center gap-4 bg-secondary/40 p-6">
//         <button
//           type="button"
//           onClick={() => go(-1)}
//           aria-label="Previous achiever"
//           className="absolute left-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
//         >
//           <ChevronLeft className="size-5" />
//         </button>

//         <div className="relative aspect-[4/5] w-40">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, x: 40, scale: 0.9 }}
//               animate={{ opacity: 1, x: 0, scale: 1 }}
//               exit={{ opacity: 0, x: -40, scale: 0.9 }}
//               transition={{ duration: 0.4, ease: EASE }}
//               className="absolute inset-0 overflow-hidden rounded-xl border-4 border-white shadow-lg"
//             >
//               <Image
//                 src={current.image}
//                 alt={current.name || `Achiever ${index + 1}`}
//                 fill
//                 className="object-cover"
//                 sizes="160px"
//               />
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         <button
//           type="button"
//           onClick={() => go(1)}
//           aria-label="Next achiever"
//           className="absolute right-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
//         >
//           <ChevronRight className="size-5" />
//         </button>

//         <div className="flex gap-1.5">
//           {achievers.map((a, i) => (
//             <button
//               key={i}
//               type="button"
//               onClick={() => setIndex(i)}
//               aria-label={`Go to achiever ${i + 1}`}
//               className={cn(
//                 'h-1.5 rounded-full transition-all',
//                 i === index ? 'w-6 bg-primary' : 'w-1.5 bg-navy/30'
//               )}
//             />
//           ))}
//         </div>
//       </div>
//     </CardShell>
//   )
// }

// /* ============================================================
//    EXPORT — THREE-COLUMN SECTION
// ============================================================ */

// export function HomeHighlights() {
//   return (
//     <section className="mx-auto max-w-7xl overflow-x-clip px-6 py-14 md:px-20">
//       <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//         <LatestUpdates />
//         <RecentAnnouncements />
//         <AchieversCarousel />
//       </div>
//     </section>
//   )
// }



// 'use client'

// import { useEffect, useState } from 'react'
// import { createPortal } from 'react-dom'
// import Image from 'next/image'
// import { SiteImage } from '@/components/site/site-image'
// import { AnimatePresence, motion } from 'motion/react'
// import {
//   Megaphone,
//   Bell,
//   Trophy,
//   ChevronLeft,
//   ChevronRight,
//   Pin,
//   Eye,
//   Download,
//   X,
//   FileText,
// } from 'lucide-react'
// import { cn } from '@/lib/utils'
// import { usePhotoRows } from '@/lib/site-images'
// import { defaultAchieverImages } from '@/lib/gallery-data'

// /* ============================================================
//    DATA
//    PDF files ko yahan rakhein:
//    public/documents/admission-2027-28.pdf
//    public/documents/admission-2027-28-hindi.pdf (optional)
// ============================================================ */

// type Badge = 'new' | 'important'

// type UpdateItem = {
//   text: string
//   details?: string[]
//   fullDetails?: string[]
//   date?: string
//   href: string
//   badges?: Badge[]
//   isPdf?: boolean
// }

// type AnnouncementItem = {
//   date: string
//   title: string
//   summary?: string
//   slot: string
//   image: string
//   href: string
//   badges?: Badge[]
//   isPdf?: boolean
// }

// const updates: UpdateItem[] = [
//   {
//     text: 'Admission Open for Class Nursery to Class IX (Session 2027-28)',
//     details: [
//       'Admission form: Rs. 500/- from the Fee Counter (9:00 a.m. to 2:00 p.m.)',
//       'Entrance Test: 13/02/2027 (Saturday) at 12:30 p.m.',
//       'Result: 20/02/2027 (Saturday)',
//       'Admission dates: 22, 23 & 24/02/2027 (9:00 a.m. to 1:30 p.m.)',
//     ],
//     date: '02-Dec-2026',
//     fullDetails: [
//       'Parents/guardians interested in admission for their wards in Class Nursery to Std. IX (Session 2027-28) may take the admission form from the Fee Counter Office during office hours, 9:00 a.m. to 2:00 p.m. Cost of the form: Rs. 500/-.',
//       'Entrance Test: 13/02/2027 (Saturday) at 12:30 p.m. for Class Nursery, LKG, UKG, Std. I to Std. IX.',
//       'Result: 20/02/2027 (Saturday).',
//       'Admission for qualified candidates: 22/02/2027, 23/02/2027 & 24/02/2027, 9:00 a.m. to 1:30 p.m. Transfer Certificate (T.C.) from the previous school is required at the time of admission.',
//       'Birth Certificate is required for students of Class Nursery, LKG & UKG at the time of admission.',
//       'Submit two passport size and two stamp size colored photographs of the ward along with the Admission Form on 13/02/2027 (Saturday).',
//       'Submit Aadhaar card of parents and child, with two photocopies, along with the Admission Form on 13/02/2027 (Saturday).',
//       'Admission Fee: Rs. 5000/-.',
//       'Free items for Nursery: a pair of socks, belt & tie.',
//     ],
//     href: '/documents/notice.pdf',
//     badges: ['new', 'important'],
//     isPdf: true,
//   },
// ]

// const announcements: AnnouncementItem[] = [
//   {
//     date: '02-Dec-2026',
//     title: 'Admission Notice 2027-28: Class Nursery to Class IX',
//     summary:
//       'Parents/guardians may collect the admission form (Rs. 500/-) from the Fee Counter. Entrance test on 13/02/2027 for Nursery, LKG, UKG and Std. I to IX. Transfer Certificate is required at the time of admission; Birth Certificate is required for Nursery, LKG & UKG. Admission fee: Rs. 5000/-. Nursery students get a free pair of socks, belt and tie.',
//     slot: 'announcement-1',
//     image: '/images/3.png',
//     href: '/documents/notice.pdf',
//     badges: ['new', 'important'],
//     isPdf: true,
//   },
//   //   {
//   //     date: '26 to 31-Dec-2025',
//   //     title: 'Winter break / Cold-wave closure',
//   //     slot: 'announcement-2',
//   //     image: '/images/announcements/winter-break.JPG',
//   //     href: '/documents/winter-break.pdf',
//   //     badges: ['new'],
//   //   },
// ]

// const defaultAchievers = defaultAchieverImages.map((image) => ({ name: '', cls: '', image }))

// const achieverCategories = ['achievers']

// const EASE = [0.22, 1, 0.36, 1] as const

// /* ============================================================
//    BADGES (NEW / IMPORTANT)
// ============================================================ */

// function Badges({ badges }: { badges?: Badge[] }) {
//   if (!badges?.length) return null
//   return (
//     <span className="inline-flex shrink-0 items-center gap-1">
//       {badges.includes('new') && (
//         <motion.span
//           animate={{ scale: [1, 1.12, 1] }}
//           transition={{ duration: 1.2, repeat: Infinity }}
//           className="rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
//         >
//           New
//         </motion.span>
//       )}
//       {badges.includes('important') && (
//         <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
//           Important
//         </span>
//       )}
//     </span>
//   )
// }

// function ActionButtons({ href, isPdf }: { href: string; isPdf?: boolean }) {
//   return (
//     <div className="flex items-center gap-2">
//       <a
//         href={href}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:opacity-90"
//       >
//         <Eye className="size-3.5" /> View
//       </a>
//       {isPdf && (
//         <a
//           href={href}
//           download
//           className="inline-flex items-center gap-1.5 rounded-full bg-blue-900 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
//         >
//           <Download className="size-3.5" /> Download
//         </a>
//       )}
//     </div>
//   )
// }

// /* ============================================================
//    NOTICES POPUP (opens from "More")
// ============================================================ */

// function NoticesModal({ open, onClose }: { open: boolean; onClose: () => void }) {
//   const [mounted, setMounted] = useState(false)
//   useEffect(() => setMounted(true), [])

//   useEffect(() => {
//     if (!open) return
//     const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
//     document.addEventListener('keydown', onKey)
//     const prev = document.body.style.overflow
//     document.body.style.overflow = 'hidden'
//     return () => {
//       document.removeEventListener('keydown', onKey)
//       document.body.style.overflow = prev
//     }
//   }, [open, onClose])

//   if (!mounted) return null

//   return createPortal(
//     <AnimatePresence>
//       {open && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.2 }}
//           onClick={onClose}
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
//         >
//           <motion.div
//             role="dialog"
//             aria-modal="true"
//             aria-label="Latest Updates"
//             initial={{ opacity: 0, y: 30, scale: 0.96 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 30, scale: 0.96 }}
//             transition={{ duration: 0.3, ease: EASE }}
//             onClick={(e) => e.stopPropagation()}
//             className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-card shadow-2xl"
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-navy to-brand-blue px-5 py-4 text-white">
//               <div className="flex items-center gap-2.5 font-heading text-lg font-bold">
//                 <Bell className="size-5" /> Latest Updates
//               </div>
//               <button
//                 type="button"
//                 onClick={onClose}
//                 aria-label="Close"
//                 className="flex size-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
//               >
//                 <X className="size-5" />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="flex-1 space-y-8 overflow-y-auto p-5 md:p-6">
//               {updates.map((u, i) => (
//                 <article key={i} className="space-y-4">
//                   <div className="flex flex-wrap items-center gap-2">
//                     <Badges badges={u.badges} />
//                     {u.date && (
//                       <span className="text-xs font-bold text-primary">{u.date}</span>
//                     )}
//                   </div>
//                   <h3 className="font-heading text-xl font-bold text-foreground">{u.text}</h3>

//                   <ol className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
//                     {(u.fullDetails ?? u.details ?? []).map((d, k) => (
//                       <li key={k} className="flex gap-3">
//                         <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
//                           {k + 1}
//                         </span>
//                         <span>{d}</span>
//                       </li>
//                     ))}
//                   </ol>

//                   <ActionButtons href={u.href} isPdf={u.isPdf} />

//                   {u.isPdf && (
//                     <div className="hidden overflow-hidden rounded-xl border border-border md:block">
//                       <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2 text-xs font-bold text-muted-foreground">
//                         <FileText className="size-4" /> PDF Preview
//                       </div>
//                       <iframe
//                         src={`${u.href}#toolbar=0`}
//                         title={u.text}
//                         className="h-[420px] w-full"
//                       />
//                     </div>
//                   )}
//                 </article>
//               ))}
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>,
//     document.body
//   )
// }

// /* ============================================================
//    SHARED CARD SHELL
// ============================================================ */

// function CardShell({
//   icon,
//   title,
//   headerClass,
//   children,
//   delay = 0,
// }: {
//   icon: React.ReactNode
//   title: string
//   headerClass: string
//   children: React.ReactNode
//   delay?: number
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: false, amount: 0.2 }}
//       transition={{ delay, duration: 0.7, ease: EASE }}
//       whileHover={{ y: -6, transition: { duration: 0.25, delay: 0 } }}
//       className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-shadow hover:shadow-xl"
//     >
//       <div
//         className={cn(
//           'flex items-center gap-2.5 px-5 py-4 font-heading text-lg font-bold text-white',
//           headerClass
//         )}
//       >
//         <motion.span
//           initial={{ scale: 0, rotate: -45 }}
//           whileInView={{ scale: 1, rotate: 0 }}
//           viewport={{ once: false }}
//           transition={{ delay: delay + 0.3, type: 'spring', stiffness: 260, damping: 15 }}
//           className="flex"
//         >
//           {icon}
//         </motion.span>
//         <span className="text-balance">{title}</span>
//       </div>
//       <div className="flex flex-1 flex-col">{children}</div>
//     </motion.div>
//   )
// }

// /* ============================================================
//    COLUMN 1 — LATEST UPDATES
// ============================================================ */

// function LatestUpdates() {
//   const [open, setOpen] = useState(false)
//   return (
//     <CardShell
//       icon={<Bell className="size-5 shrink-0" />}
//       title="Latest Updates"
//       headerClass="bg-gradient-to-r from-navy to-brand-blue"
//       delay={0}
//     >
//       <div className="flex flex-1 flex-col justify-between gap-6 p-5">
//         <ul className="space-y-4">
//           {updates.map((u, i) => (
//             <motion.li
//               key={i}
//               initial={{ opacity: 0, x: -20 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: false }}
//               transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: EASE }}
//               className="flex gap-3"
//             >
//               <motion.span
//                 animate={{ rotate: [0, -12, 12, 0] }}
//                 transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
//                 className="mt-0.5 flex"
//               >
//                 <Pin className="size-5 shrink-0 text-primary" />
//               </motion.span>

//               <div className="min-w-0 flex-1 space-y-2.5">
//                 <Badges badges={u.badges} />
//                 <p className="text-sm font-semibold leading-relaxed text-foreground">
//                   {u.text}
//                 </p>
//                 {u.details && (
//                   <ul className="space-y-1.5 text-[13px] leading-snug text-muted-foreground">
//                     {u.details.map((d, k) => (
//                       <li key={k} className="flex gap-2">
//                         <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
//                         <span>{d}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//                 <ActionButtons href={u.href} isPdf={u.isPdf} />
//               </div>
//             </motion.li>
//           ))}
//         </ul>

//         <motion.button
//           type="button"
//           onClick={() => setOpen(true)}
//           initial={{ opacity: 0, x: 20 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: false }}
//           transition={{ delay: 0.5, duration: 0.5 }}
//           className="group inline-flex w-fit items-center gap-1 self-end text-sm font-bold text-primary hover:underline"
//         >
//           More{' '}
//           <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
//         </motion.button>

//         <NoticesModal open={open} onClose={() => setOpen(false)} />
//       </div>
//     </CardShell>
//   )
// }

// /* ============================================================
//    COLUMN 2 — RECENT ANNOUNCEMENTS
// ============================================================ */

// function RecentAnnouncements() {
//   return (
//     <CardShell
//       icon={<Megaphone className="size-5 shrink-0" />}
//       title="Recent Announcements"
//       headerClass="bg-gradient-to-r from-primary to-orange-500"
//       delay={0.15}
//     >
//       <ul className="divide-y divide-border/60 p-2">
//         {announcements.map((a, i) => (
//           <motion.li
//             key={i}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: false }}
//             transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: EASE }}
//             className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
//           >
//             <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border">
//               <SiteImage
//                 slot={a.slot}
//                 fallback={a.image}
//                 alt=""
//                 fill
//                 className="object-cover"
//                 sizes="64px"
//               />
//             </div>

//             <div className="min-w-0 flex-1 space-y-2">
//               <div className="flex flex-wrap items-center gap-2">
//                 <p className="text-xs font-bold text-primary">{a.date}</p>
//                 <Badges badges={a.badges} />
//               </div>
//               <p className="text-sm font-semibold leading-snug text-foreground">{a.title}</p>
//               {a.summary && (
//                 <p className="text-[13px] leading-snug text-muted-foreground">{a.summary}</p>
//               )}
//               <ActionButtons href={a.href} isPdf={a.isPdf} />
//             </div>
//           </motion.li>
//         ))}
//       </ul>
//     </CardShell>
//   )
// }

// /* ============================================================
//    COLUMN 3 — ACHIEVERS CAROUSEL
// ============================================================ */

// function AchieversCarousel() {
//   const [index, setIndex] = useState(0)
//   const rows = usePhotoRows(achieverCategories)
//   const achievers = rows
//     ? rows.map((r) => ({ name: r.caption, cls: '', image: r.url }))
//     : defaultAchievers

//   const total = achievers.length

//   useEffect(() => {
//     if (total < 2) return
//     const id = setInterval(() => setIndex((i) => (i + 1) % total), 5000)
//     return () => clearInterval(id)
//   }, [total])

//   const go = (dir: number) => setIndex((i) => (i + dir + total) % total)
//   const current = achievers[index % total]

//   return (
//     <CardShell
//       icon={<Trophy className="size-5 shrink-0" />}
//       title="Achievers @ 2025 (Class - X)"
//       headerClass="bg-gradient-to-r from-navy via-blue-600 to-white"
//       delay={0.3}
//     >
//       <div className="relative flex flex-1 flex-col items-center justify-center gap-4 bg-secondary/40 p-6">
//         <button
//           type="button"
//           onClick={() => go(-1)}
//           aria-label="Previous achiever"
//           className="absolute left-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
//         >
//           <ChevronLeft className="size-5" />
//         </button>

//         <div className="relative aspect-[4/5] w-40">
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, x: 40, scale: 0.9 }}
//               animate={{ opacity: 1, x: 0, scale: 1 }}
//               exit={{ opacity: 0, x: -40, scale: 0.9 }}
//               transition={{ duration: 0.4, ease: EASE }}
//               className="absolute inset-0 overflow-hidden rounded-xl border-4 border-white shadow-lg"
//             >
//               <Image
//                 src={current.image}
//                 alt={current.name || `Achiever ${index + 1}`}
//                 fill
//                 className="object-cover"
//                 sizes="160px"
//               />
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         <button
//           type="button"
//           onClick={() => go(1)}
//           aria-label="Next achiever"
//           className="absolute right-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
//         >
//           <ChevronRight className="size-5" />
//         </button>

//         <div className="flex gap-1.5">
//           {achievers.map((a, i) => (
//             <button
//               key={i}
//               type="button"
//               onClick={() => setIndex(i)}
//               aria-label={`Go to achiever ${i + 1}`}
//               className={cn(
//                 'h-1.5 rounded-full transition-all',
//                 i === index ? 'w-6 bg-primary' : 'w-1.5 bg-navy/30'
//               )}
//             />
//           ))}
//         </div>
//       </div>
//     </CardShell>
//   )
// }

// /* ============================================================
//    EXPORT — THREE-COLUMN SECTION
// ============================================================ */

// export function HomeHighlights() {
//   return (
//     <section className="mx-auto max-w-7xl overflow-x-clip px-6 py-14 md:px-20">
//       <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//         <LatestUpdates />
//         <RecentAnnouncements />
//         <AchieversCarousel />
//       </div>
//     </section>
//   )
// }


'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { SiteImage } from '@/components/site/site-image'
import { AnimatePresence, motion } from 'motion/react'
import {
  Megaphone,
  Bell,
  Trophy,
  ChevronLeft,
  ChevronRight,
  Pin,
  Eye,
  Download,
  X,
  FileText,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePhotoRows } from '@/lib/site-images'
import { defaultAchieverImages } from '@/lib/gallery-data'
import { updates, type Badge } from '@/lib/notices'

/* ============================================================
   DATA
   PDF files ko yahan rakhein:
   public/documents/admission-2027-28.pdf
   public/documents/admission-2027-28-hindi.pdf (optional)
============================================================ */

type AnnouncementItem = {
  date: string
  title: string
  summary?: string
  slot: string
  image: string
  href: string
  badges?: Badge[]
  isPdf?: boolean
}

const announcements: AnnouncementItem[] = [
  {
    date: '02-Dec-2026',
    title: 'Admission Notice 2027-28: Class Nursery to Class IX',
    summary:
      'Parents/guardians may collect the admission form (Rs. 500/-) from the Fee Counter. Entrance test on 13/02/2027 for Nursery, LKG, UKG and Std. I to IX. Transfer Certificate is required at the time of admission; Birth Certificate is required for Nursery, LKG & UKG. Admission fee: Rs. 5000/-. Nursery students get a free pair of socks, belt and tie.',
    slot: 'announcement-1',
    image: '/images/3.png',
    href: '/documents/admission-2027-28.pdf',
    badges: ['new', 'important'],
    isPdf: true,
  },
  //   {
  //     date: '26 to 31-Dec-2025',
  //     title: 'Winter break / Cold-wave closure',
  //     slot: 'announcement-2',
  //     image: '/images/announcements/winter-break.JPG',
  //     href: '/documents/winter-break.pdf',
  //     badges: ['new'],
  //   },
]

const defaultAchievers = defaultAchieverImages.map((image) => ({ name: '', cls: '', image }))

const achieverCategories = ['achievers']

const EASE = [0.22, 1, 0.36, 1] as const

/* ============================================================
   BADGES (NEW / IMPORTANT)
============================================================ */

function Badges({ badges }: { badges?: Badge[] }) {
  if (!badges?.length) return null
  return (
    <span className="inline-flex shrink-0 items-center gap-1">
      {badges.includes('new') && (
        <motion.span
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
        >
          New
        </motion.span>
      )}
      {badges.includes('important') && (
        <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
          Important
        </span>
      )}
    </span>
  )
}

function ActionButtons({ href, isPdf }: { href: string; isPdf?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:opacity-90"
      >
        <Eye className="size-3.5" /> View
      </a>
      {isPdf && (
        <a
          href={href}
          download
          className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Download className="size-3.5" /> PDF
        </a>
      )}
    </div>
  )
}

/* ============================================================
   NOTICES POPUP (opens from "More")
============================================================ */

function NoticesModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Latest Updates"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-navy to-brand-blue px-5 py-4 text-white">
              <div className="flex items-center gap-2.5 font-heading text-lg font-bold">
                <Bell className="size-5" /> Latest Updates
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex size-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-8 overflow-y-auto p-5 md:p-6">
              {updates.map((u, i) => (
                <article key={i} className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badges badges={u.badges} />
                    {u.date && (
                      <span className="text-xs font-bold text-primary">{u.date}</span>
                    )}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">{u.text}</h3>

                  <ol className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
                    {(u.fullDetails ?? u.details ?? []).map((d, k) => (
                      <li key={k} className="flex gap-3">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {k + 1}
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ol>

                  <ActionButtons href={u.href} isPdf={u.isPdf} />

                  {u.isPdf && (
                    <div className="hidden overflow-hidden rounded-xl border border-border md:block">
                      <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-2 text-xs font-bold text-muted-foreground">
                        <FileText className="size-4" /> PDF Preview
                      </div>
                      <iframe
                        src={`${u.href}#toolbar=0`}
                        title={u.text}
                        className="h-[420px] w-full"
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

/* ============================================================
   SHARED CARD SHELL
============================================================ */

function CardShell({
  icon,
  title,
  headerClass,
  children,
  delay = 0,
}: {
  icon: React.ReactNode
  title: string
  headerClass: string
  children: React.ReactNode
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ delay, duration: 0.7, ease: EASE }}
      whileHover={{ y: -6, transition: { duration: 0.25, delay: 0 } }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-shadow hover:shadow-xl"
    >
      <div
        className={cn(
          'flex items-center gap-2.5 px-5 py-4 font-heading text-lg font-bold text-white',
          headerClass
        )}
      >
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: false }}
          transition={{ delay: delay + 0.3, type: 'spring', stiffness: 260, damping: 15 }}
          className="flex"
        >
          {icon}
        </motion.span>
        <span className="text-balance">{title}</span>
      </div>
      <div className="flex flex-1 flex-col">{children}</div>
    </motion.div>
  )
}

/* ============================================================
   COLUMN 1 — LATEST UPDATES
============================================================ */

function LatestUpdates() {
  const [open, setOpen] = useState(false)
  return (
    <CardShell
      icon={<Bell className="size-5 shrink-0" />}
      title="Latest Updates"
      headerClass="bg-gradient-to-r from-navy to-brand-blue"
      delay={0}
    >
      <div className="flex flex-1 flex-col justify-between gap-6 p-5">
        <ul className="space-y-4">
          {updates.map((u, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: EASE }}
              className="flex gap-3"
            >
              <motion.span
                animate={{ rotate: [0, -12, 12, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                className="mt-0.5 flex"
              >
                <Pin className="size-5 shrink-0 text-primary" />
              </motion.span>

              <div className="min-w-0 flex-1 space-y-2.5">
                <Badges badges={u.badges} />
                <p className="text-sm font-semibold leading-relaxed text-foreground">
                  {u.text}
                </p>
                {u.details && (
                  <ul className="space-y-1.5 text-[13px] leading-snug text-muted-foreground">
                    {u.details.map((d, k) => (
                      <li key={k} className="flex gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <ActionButtons href={u.href} isPdf={u.isPdf} />
              </div>
            </motion.li>
          ))}
        </ul>

        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="group inline-flex w-fit items-center gap-1 self-end text-sm font-bold text-primary hover:underline"
        >
          More{' '}
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
        </motion.button>

        <NoticesModal open={open} onClose={() => setOpen(false)} />
      </div>
    </CardShell>
  )
}

/* ============================================================
   COLUMN 2 — RECENT ANNOUNCEMENTS
============================================================ */

function RecentAnnouncements() {
  return (
    <CardShell
      icon={<Megaphone className="size-5 shrink-0" />}
      title="Recent Announcements"
      headerClass="bg-gradient-to-r from-primary to-orange-500"
      delay={0.15}
    >
      <ul className="divide-y divide-border/60 p-2">
        {announcements.map((a, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: EASE }}
            className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-border">
              <SiteImage
                slot={a.slot}
                fallback={a.image}
                alt=""
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold text-primary">{a.date}</p>
                <Badges badges={a.badges} />
              </div>
              <p className="text-sm font-semibold leading-snug text-foreground">{a.title}</p>
              {a.summary && (
                <p className="text-[13px] leading-snug text-muted-foreground">{a.summary}</p>
              )}
              <ActionButtons href={a.href} isPdf={a.isPdf} />
            </div>
          </motion.li>
        ))}
      </ul>
    </CardShell>
  )
}

/* ============================================================
   COLUMN 3 — ACHIEVERS CAROUSEL
============================================================ */

function AchieversCarousel() {
  const [index, setIndex] = useState(0)
  const rows = usePhotoRows(achieverCategories)
  const achievers = rows
    ? rows.map((r) => ({ name: r.caption, cls: '', image: r.url }))
    : defaultAchievers

  const total = achievers.length

  useEffect(() => {
    if (total < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 5000)
    return () => clearInterval(id)
  }, [total])

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total)
  const current = achievers[index % total]

  return (
    <CardShell
      icon={<Trophy className="size-5 shrink-0" />}
      title="Achievers @ 2025 (Class - X)"
      headerClass="bg-gradient-to-r from-navy via-blue-600 to-white"
      delay={0.3}
    >
      <div className="relative flex flex-1 flex-col items-center justify-center gap-4 bg-secondary/40 p-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous achiever"
          className="absolute left-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
        >
          <ChevronLeft className="size-5" />
        </button>

        <div className="relative aspect-[4/5] w-40">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.9 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="absolute inset-0 overflow-hidden rounded-xl border-4 border-white shadow-lg"
            >
              <Image
                src={current.image}
                alt={current.name || `Achiever ${index + 1}`}
                fill
                className="object-cover"
                sizes="160px"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next achiever"
          className="absolute right-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform hover:scale-110"
        >
          <ChevronRight className="size-5" />
        </button>

        <div className="flex gap-1.5">
          {achievers.map((a, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to achiever ${i + 1}`}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === index ? 'w-6 bg-primary' : 'w-1.5 bg-navy/30'
              )}
            />
          ))}
        </div>
      </div>
    </CardShell>
  )
}

/* ============================================================
   EXPORT — THREE-COLUMN SECTION
============================================================ */

export function HomeHighlights() {
  return (
    <section className="mx-auto max-w-7xl overflow-x-clip px-6 py-14 md:px-20">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <LatestUpdates />
        <RecentAnnouncements />
        <AchieversCarousel />
      </div>
    </section>
  )
}