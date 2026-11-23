'use client'

import { useMemo } from 'react'
import { usePhotoRows } from './site-images'

export type GalleryPhoto = {
  src: string
  caption: string
}

export type GalleryCategory = {
  id: string
  title: string
  photos: GalleryPhoto[]
}

/*
|--------------------------------------------------------------------------
| GALLERY DATA
|--------------------------------------------------------------------------
| You can add ANY number of images inside each category.
|--------------------------------------------------------------------------
*/

export const defaultGalleryCategories: GalleryCategory[] = [
  {
    id: 'campus',
    title: 'School Campus',
    photos: [
      {
        src: '/images/sch.png',
        caption: 'School Campus',
      },
      {
        src: '/images/img2.jpg',
        caption: 'School Building',
      },
      {
        src: '/images/img4.jpg',
        caption: 'School Premises',
      },
    ],
  },

  {
    id: 'classroom',
    title: 'Classroom & Learning',
    photos: [
      {
        src: '/images/library.png',
        caption: 'Classroom Learning',
      },
      // {
      //   src: '/images/library.png',
      //   caption: 'Interactive Learning',
      // },
      // {
      //   src: '/images/library.png',
      //   caption: 'Students Learning',
      // },
    ],
  },
    {
    id: 'staff-activities',
    title: 'Staff Activities',
    photos: [
      {
        src: '/images/m.jpeg',
        caption: 'In House training-Resource person- Dr. Nirmala Samuel',
      },
      {
        src: '/images/m3.jpeg',
        caption: 'In House training-Resource person- Dr. Nirmala Samuel',
      },
      {
        src: '/images/m2.jpeg',
        caption: 'In House training-Resource person- Dr. Nirmala Samuel',
      },
       {
        src: '/images/m5.jpeg',
        caption: 'In House training-Resource person- Dr. Nirmala Samuel',
      },
    ],
  },

  {
    id: 'events',
    title: 'Events',
    photos: [
      {
        src: '/images/img12.jpeg',
        caption: 'Classroom Activities',
      },
      {
        src: '/images/img13.jpeg',
        caption: 'Classroom Activities',
      },
      {
        src: '/images/img14.jpeg',
        caption: 'Classroom Activities',
      },
      {
        src: '/images/vn.jpeg',
        caption: 'Celebration of Van Mahotsav 2026',
      },
      {
        src: '/images/vn4.jpeg',
        caption: 'Celebration of Van Mahotsav 2026',
      },
      {
        src: '/images/vn2.jpeg',
        caption: 'Celebration of Van Mahotsav 2026',
      },
      {
        src: '/images/vn3.jpeg',
        caption: 'Celebration of Van Mahotsav 2026',
      },
        {
        src: '/images/vn5.jpeg',
        caption: 'Celebration of Van Mahotsav 2026',
      },
      {
        src: '/images/vn6.jpeg',
        caption: 'Celebration of Van Mahotsav 2026',
      },

    ],
  },

  {
    id: 'sports',
    title: 'Sports & Activities',
    photos: [
      {
        src: '/images/img9.jpeg',
        caption: 'Outdoor Sports',
      },
      {
        src: '/images/img10.jpeg',
        caption: 'Outdoor Sports',
      },
      {
        src: '/images/img11.jpeg',
        caption: 'Outdoor Sports',
      },
      {
        src: '/images/img6.jpg',
        caption: 'Sports Day',
      },
      {
        src: '/images/img7.jpg',
        caption: 'Outdoor Activities',
      },
      {
        src: '/images/img8.jpg',
        caption: 'Student Activities',
      },
      {
        src: '/images/vl.jpeg',
        caption: 'Inter School Volleyball Tournament',
      },
      {
        src: '/images/vl1.jpeg',
        caption: 'Inter School Volleyball Tournament',
      },
      {
        src: '/images/vl2.jpeg',
        caption: 'Inter School Volleyball Tournament',
      },
      {
        src: '/images/vl3.jpeg',
        caption: 'Inter School Volleyball Tournament',
      },
    ],
  },

  {
    id: 'transport',
    title: 'School Transport',
    photos: [
      {
        src: '/images/trans.png',
        caption: 'School Transport',
      },
    ],
  },
]

export const GALLERY_CATEGORY_IDS = defaultGalleryCategories.map((c) => c.id)

/**
 * Gallery shown on the website: photos managed from /admin (Supabase) when available,
 * otherwise the built-in defaults above.
 */
export function useGalleryCategories(): GalleryCategory[] {
  const rows = usePhotoRows(GALLERY_CATEGORY_IDS)
  return useMemo(() => {
    if (!rows) return defaultGalleryCategories
    return defaultGalleryCategories
      .map((c) => ({
        ...c,
        photos: rows.filter((r) => r.category === c.id).map((r) => ({ src: r.url, caption: r.caption })),
      }))
      .filter((c) => c.photos.length > 0)
  }, [rows])
}

/** Original Class-X achievers images shown in the home page carousel (managed from /admin → Achievers). */
export const defaultAchieverImages = [
  '/images/an (3).png',
  '/images/an (7).png',
  '/images/an (2).png',
  '/images/an (5).png',
  '/images/an (4).png',
  '/images/an (8).png',
  '/images/an (6).png',
  '/images/an (1).png',
]
