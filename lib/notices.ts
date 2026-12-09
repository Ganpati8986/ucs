/* ============================================================
   NOTICES DATA (shared by HomeHighlights + AdmissionPopup)
   Naya notice add karna ho to `updates` me entry daalein.
============================================================ */

/** Admission notice popup is date tak har visit/refresh par dikhega (YYYY-MM-DD). */
export const NOTICE_SHOW_UNTIL = '2027-01-31'

export type Badge = 'new' | 'important'

export type UpdateItem = {
  text: string
  details?: string[]
  fullDetails?: string[]
  date?: string
  href: string
  badges?: Badge[]
  isPdf?: boolean
}

export const updates: UpdateItem[] = [
  {
    text: 'Admission Open for Class Nursery to Class IX (Session 2027-28)',
    details: [
      'Admission form: Rs. 500/- from the Fee Counter (9:00 a.m. to 2:00 p.m.)',
      'Entrance Test: 13/02/2027 (Saturday) at 12:30 p.m.',
      'Result: 20/02/2027 (Saturday)',
      'Admission dates: 22, 23 & 24/02/2027 (9:00 a.m. to 1:30 p.m.)',
    ],
    date: '02-Dec-2026',
    fullDetails: [
      'Parents/guardians interested in admission for their wards in Class Nursery to Std. IX (Session 2027-28) may take the admission form from the Fee Counter Office during office hours, 9:00 a.m. to 2:00 p.m. Cost of the form: Rs. 500/-.',
      'Entrance Test: 13/02/2027 (Saturday) at 12:30 p.m. for Class Nursery, LKG, UKG, Std. I to Std. IX.',
      'Result: 20/02/2027 (Saturday).',
      'Admission for qualified candidates: 22/02/2027, 23/02/2027 & 24/02/2027, 9:00 a.m. to 1:30 p.m. Transfer Certificate (T.C.) from the previous school is required at the time of admission.',
      'Birth Certificate is required for students of Class Nursery, LKG & UKG at the time of admission.',
      'Submit two passport size and two stamp size colored photographs of the ward along with the Admission Form on 13/02/2027 (Saturday).',
      'Submit Aadhaar card of parents and child, with two photocopies, along with the Admission Form on 13/02/2027 (Saturday).',
      'Admission Fee: Rs. 5000/-.',
      'Free items for Nursery: a pair of socks, belt & tie.',
    ],
    href: '/documents/notice.pdf',
    badges: ['new', 'important'],
    isPdf: true,
  },
]