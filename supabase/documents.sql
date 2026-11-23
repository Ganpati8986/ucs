-- Run ONCE in Supabase → SQL Editor (adds PDF document management to the admin panel)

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
