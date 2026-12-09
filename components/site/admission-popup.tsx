// 'use client'

// import { useEffect, useState } from 'react'
// import { SiteImage } from '@/components/site/site-image'
// import { GraduationCap } from 'lucide-react'
// import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
// import { school } from '@/lib/site'

// const classes = [
//   'Nursery',
//   'LKG',
//   'UKG',
//   ...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`),
// ]

// const inputClass =
//   'w-full rounded-sm border border-input bg-white px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30'

// export function AdmissionPopup() {
//   const [open, setOpen] = useState(false)

//   useEffect(() => {
//     const timer = setTimeout(() => setOpen(true), 800)
//     return () => clearTimeout(timer)
//   }, [])

//   function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     const data = new FormData(e.currentTarget)
//     const body = [
//       `Student Name: ${data.get('student')}`,
//       `Parent Name: ${data.get('parent')}`,
//       `Class Applying For: ${data.get('class')}`,
//       `Phone: ${data.get('phone')}`,
//       `Email: ${data.get('email')}`,
//     ].join('\n')
//     window.location.href = `mailto:${school.email}?subject=${encodeURIComponent('Admission Enquiry 2026-27')}&body=${encodeURIComponent(body)}`
//     setOpen(false)
//   }

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto rounded-sm p-0 sm:max-w-3xl">
//         <div className="grid md:grid-cols-5">
//           <div className="relative hidden bg-navy md:col-span-2 md:block">
//             <SiteImage slot="admission-popup" fallback="/images/7.png" alt="" fill className="object-cover opacity-40" sizes="300px" />
//             <div className="relative flex h-full flex-col justify-end gap-3 p-6 text-white">
//               <span className="flex size-12 items-center justify-center rounded-full bg-primary">
//                 <GraduationCap className="size-6" aria-hidden />
//               </span>
//               <p className="font-heading text-2xl font-extrabold leading-tight">Admissions Open 2026-27</p>
//               <p className="text-sm text-white/80">Nursery to Class X · {school.affiliation}</p>
//             </div>
//           </div>
//           <div className="flex flex-col gap-5 p-6 md:col-span-3 md:p-8">
//             <div className="flex flex-col gap-2 pr-6">
//               <p className="text-sm font-bold uppercase tracking-wider text-primary md:hidden">Admissions Open 2026-27</p>
//               <DialogTitle className="font-heading text-2xl font-extrabold text-navy">Admission Enquiry Form</DialogTitle>
//               <DialogDescription>
//                 Share a few details and our admissions team will get back to you shortly.
//               </DialogDescription>
//             </div>
//             <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
//               <Field label="Student Name" htmlFor="popup-student">
//                 <input id="popup-student" name="student" required className={inputClass} />
//               </Field>
//               <Field label="Parent Name" htmlFor="popup-parent">
//                 <input id="popup-parent" name="parent" required autoComplete="name" className={inputClass} />
//               </Field>
//               <Field label="Class Applying For" htmlFor="popup-class">
//                 <select id="popup-class" name="class" required defaultValue="" className={inputClass}>
//                   <option value="" disabled>
//                     Select class
//                   </option>
//                   {classes.map((c) => (
//                     <option key={c}>{c}</option>
//                   ))}
//                 </select>
//               </Field>
//               <Field label="Phone" htmlFor="popup-phone">
//                 <input id="popup-phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
//               </Field>
//               <Field label="Email" htmlFor="popup-email" className="sm:col-span-2">
//                 <input id="popup-email" name="email" type="email" autoComplete="email" className={inputClass} />
//               </Field>
//               <button
//                 type="submit"
//                 className="mt-2 rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-navy sm:col-span-2"
//               >
//                 Submit Enquiry
//               </button>
//             </form>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   )
// }

// function Field({
//   label,
//   htmlFor,
//   className,
//   children,
// }: {
//   label: string
//   htmlFor: string
//   className?: string
//   children: React.ReactNode
// }) {
//   return (
//     <div className={`flex flex-col gap-1.5 ${className ?? ''}`}>
//       <label htmlFor={htmlFor} className="text-xs font-bold text-navy">
//         {label}
//       </label>
//       {children}
//     </div>
//   )
// }


'use client'

import { useEffect, useState } from 'react'
import { SiteImage } from '@/components/site/site-image'
import { GraduationCap, Eye, Download } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { school } from '@/lib/site'
import { updates, NOTICE_SHOW_UNTIL } from '@/lib/notices'

const classes = [
  'Nursery',
  'LKG',
  'UKG',
  ...Array.from({ length: 9 }, (_, i) => `Class ${i + 1}`),
]

const inputClass =
  'w-full rounded-sm border border-input bg-white px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30'

type Step = 'notice' | 'form' | null

/** Notice abhi tak active hai ya nahi (NOTICE_SHOW_UNTIL tak) */
function isNoticeActive() {
  const until = new Date(`${NOTICE_SHOW_UNTIL}T23:59:59`)
  return new Date() <= until
}

export function AdmissionPopup() {
  const [step, setStep] = useState<Step>(null)
  const notice = updates[0]

  // Har baar page load / refresh par chalega (koi localStorage nahi)
  useEffect(() => {
    const timer = setTimeout(() => {
      setStep(notice && isNoticeActive() ? 'notice' : 'form')
    }, 800)
    return () => clearTimeout(timer)
  }, [notice])

  function closeNotice() {
    // Notice band hote hi enquiry form khulega
    setStep('form')
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = [
      `Student Name: ${data.get('student')}`,
      `Parent Name: ${data.get('parent')}`,
      `Class Applying For: ${data.get('class')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email')}`,
    ].join('\n')
    window.location.href = `mailto:${school.email}?subject=${encodeURIComponent('Admission Enquiry 2027-28')}&body=${encodeURIComponent(body)}`
    setStep(null)
  }

  return (
    <>
      {/* ================= POPUP 1 — ADMISSION NOTICE ================= */}
      <Dialog open={step === 'notice'} onOpenChange={(o) => !o && closeNotice()}>
        <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto rounded-sm p-0 sm:max-w-2xl">
          {notice && (
            <div>
              <div className="h-2 bg-gradient-to-r from-navy via-brand-blue to-primary" />
              <div className="flex flex-col gap-5 p-6 md:p-8">
                <div className="flex flex-col gap-2 pr-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-green-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      New
                    </span>
                    <span className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      Important
                    </span>
                    {notice.date && (
                      <span className="text-xs font-bold text-primary">{notice.date}</span>
                    )}
                  </div>
                  <DialogTitle className="font-heading text-2xl font-extrabold text-navy">
                    {notice.text}
                  </DialogTitle>
                  <DialogDescription>
                    Please read the notice below carefully before applying.
                  </DialogDescription>
                </div>

                <ol className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
                  {(notice.fullDetails ?? notice.details ?? []).map((d, k) => (
                    <li key={k} className="flex gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {k + 1}
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ol>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={notice.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-90"
                  >
                    <Eye className="size-3.5" /> View Notice
                  </a>
                  {notice.isPdf && (
                    <a
                      href={notice.href}
                      download
                      className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
                    >
                      <Download className="size-3.5" /> PDF
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closeNotice}
                    className="ml-auto rounded-full border border-navy px-4 py-2 text-xs font-bold text-navy transition hover:bg-navy hover:text-white"
                  >
                    Admission Enquiry Form
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ================= POPUP 2 — ENQUIRY FORM ================= */}
      <Dialog open={step === 'form'} onOpenChange={(o) => !o && setStep(null)}>
        <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto rounded-sm p-0 sm:max-w-3xl">
          <div className="grid md:grid-cols-5">
            <div className="relative hidden bg-navy md:col-span-2 md:block">
              <SiteImage slot="admission-popup" fallback="/images/7.png" alt="" fill className="object-cover opacity-40" sizes="300px" />
              <div className="relative flex h-full flex-col justify-end gap-3 p-6 text-white">
                <span className="flex size-12 items-center justify-center rounded-full bg-primary">
                  <GraduationCap className="size-6" aria-hidden />
                </span>
                <p className="font-heading text-2xl font-extrabold leading-tight">Admissions Open 2027-28</p>
                <p className="text-sm text-white/80">Nursery to Class IX · {school.affiliation}</p>
              </div>
            </div>
            <div className="flex flex-col gap-5 p-6 md:col-span-3 md:p-8">
              <div className="flex flex-col gap-2 pr-6">
                <p className="text-sm font-bold uppercase tracking-wider text-primary md:hidden">Admissions Open 2027-28</p>
                <DialogTitle className="font-heading text-2xl font-extrabold text-navy">Admission Enquiry Form</DialogTitle>
                <DialogDescription>
                  Share a few details and our admissions team will get back to you shortly.
                </DialogDescription>
              </div>
              <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
                <Field label="Student Name" htmlFor="popup-student">
                  <input id="popup-student" name="student" required className={inputClass} />
                </Field>
                <Field label="Parent Name" htmlFor="popup-parent">
                  <input id="popup-parent" name="parent" required autoComplete="name" className={inputClass} />
                </Field>
                <Field label="Class Applying For" htmlFor="popup-class">
                  <select id="popup-class" name="class" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select class
                    </option>
                    {classes.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Phone" htmlFor="popup-phone">
                  <input id="popup-phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
                </Field>
                <Field label="Email" htmlFor="popup-email" className="sm:col-span-2">
                  <input id="popup-email" name="email" type="email" autoComplete="email" className={inputClass} />
                </Field>
                <button
                  type="submit"
                  className="mt-2 rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-navy sm:col-span-2"
                >
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function Field({
  label,
  htmlFor,
  className,
  children,
}: {
  label: string
  htmlFor: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ''}`}>
      <label htmlFor={htmlFor} className="text-xs font-bold text-navy">
        {label}
      </label>
      {children}
    </div>
  )
}
