-- ============================================================
-- Ursuline Convent School — admin panel setup
-- Run ONCE in Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================

-- 1) Tables --------------------------------------------------
create table if not exists public.site_images (
  slot        text primary key,            -- e.g. 'hero-1', 'logo'
  url         text not null,
  path        text not null,               -- file path inside the storage bucket
  updated_at  timestamptz not null default now()
);

create table if not exists public.gallery_photos (
  id          uuid primary key default gen_random_uuid(),
  category    text not null,               -- 'campus', 'events', 'achievers', ...
  caption     text not null default '',
  url         text not null,
  path        text,                        -- null for the original built-in photos
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);
create index if not exists gallery_photos_category_idx on public.gallery_photos (category, sort_order);

-- 2) Row Level Security: everyone can read, only logged-in admin can change
alter table public.site_images    enable row level security;
alter table public.gallery_photos enable row level security;

drop policy if exists "public read site_images"  on public.site_images;
drop policy if exists "admin write site_images"  on public.site_images;
drop policy if exists "public read gallery"      on public.gallery_photos;
drop policy if exists "admin write gallery"      on public.gallery_photos;

create policy "public read site_images" on public.site_images    for select using (true);
create policy "admin write site_images" on public.site_images    for all to authenticated using (true) with check (true);
create policy "public read gallery"     on public.gallery_photos for select using (true);
create policy "admin write gallery"     on public.gallery_photos for all to authenticated using (true) with check (true);

-- 3) Storage bucket for uploaded images (public read)
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "public read site-media"  on storage.objects;
drop policy if exists "admin upload site-media" on storage.objects;
drop policy if exists "admin update site-media" on storage.objects;
drop policy if exists "admin delete site-media" on storage.objects;

create policy "public read site-media"  on storage.objects for select using (bucket_id = 'site-media');
create policy "admin upload site-media" on storage.objects for insert to authenticated with check (bucket_id = 'site-media');
create policy "admin update site-media" on storage.objects for update to authenticated using (bucket_id = 'site-media');
create policy "admin delete site-media" on storage.objects for delete to authenticated using (bucket_id = 'site-media');

-- 4) PDF documents (Mandatory Disclosure, Book Lists)
create table if not exists public.site_documents (
  slot        text primary key,            -- e.g. 'mand', 'class1-book-list'
  url         text not null,
  path        text not null,
  updated_at  timestamptz not null default now()
);

alter table public.site_documents enable row level security;

drop policy if exists "public read site_documents" on public.site_documents;
drop policy if exists "admin write site_documents" on public.site_documents;

create policy "public read site_documents" on public.site_documents for select using (true);
create policy "admin write site_documents" on public.site_documents for all to authenticated using (true) with check (true);
