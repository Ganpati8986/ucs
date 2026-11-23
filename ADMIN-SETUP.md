# Admin Panel — Setup & Deploy

The client opens **https://YOUR-DOMAIN/admin**, logs in, and can replace any website image,
add/delete gallery photos and update the Achievers carousel. No developer needed.
Photos are compressed in the browser before upload (saves Supabase storage).

If Supabase is not configured, the site simply shows the original images in `public/images`.

## 1. Supabase (one time)

1. Create a project at https://supabase.com.
2. **SQL Editor → New query** → paste all of `supabase/setup.sql` → **Run**.
   (Already ran an older setup.sql? Run only `supabase/documents.sql` — it adds the PDF documents table.)
3. **Authentication → Users → Add user** → create the client's email + password (tick *Auto Confirm User*).
4. **Authentication → Sign In / Providers → turn OFF "Allow new users to sign up"**
   (required — any logged-in user can edit the site).
5. **Project Settings → API** → copy *Project URL* and *anon public key*.

## 2. Environment variables

Local: copy `.env.example` to `.env.local` and fill in the two values.
Hosting (Vercel / Netlify / etc.): add the same two variables in the project settings.

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## 3. Build & deploy

```
pnpm install
pnpm build        # static export -> out/
```

- Vercel / Netlify: connect the repo; set the env vars; deploy.
- cPanel / any static host: upload the contents of `out/`.
- Env vars are baked in at build time — after changing them, build again.

## 4. How the client uses it

- **Website Images** — every fixed picture (hero slides, about, facilities, logo, banners…).
  *Replace image* → choose file → live immediately. *Reset arrow* brings back the original.
- **Photo Gallery** — choose a category → *Upload photos* (many at once), edit captions, delete.
  First time: click **Import current photos** so the existing gallery photos can also be edited/deleted.
- **Achievers (Home)** — same as gallery, for the home-page achievers box.
- **Documents (PDF)** — all Mandatory Disclosure documents and the class-wise Book Lists.
  *Replace PDF* → choose the new PDF (max 20 MB) → the website's View / Download buttons show the new file.
  The reset arrow brings back the original PDF.

## Notes

- New uploads can take a few seconds to show for visitors who already have the page open (refresh fixes it).
- Forgot password: Supabase → Authentication → Users → the user → *Send password recovery* / set a new password.
- Fixed in this version: image paths now match the real file names exactly (`img.jpg`, `RTE.pdf`).
  Earlier code used `img.JPG` / `RTE.pdf` vs `RTE.PDF`, which work on Windows but break on Linux hosting.
