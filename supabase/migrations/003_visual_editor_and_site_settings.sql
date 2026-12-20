-- Visual editor support: global site settings and page revision history.
-- Compatible with 002_production_workflows.sql, which already creates page_revisions.

-- Extend the existing revision table rather than attempting to recreate it with a
-- conflicting schema. The UI expects created_at and created_by.
alter table public.page_revisions
  add column if not exists created_by uuid references auth.users(id),
  add column if not exists created_at timestamptz not null default now();

update public.page_revisions
set created_at = coalesce(created_at, changed_at, now())
where created_at is null;

create index if not exists page_revisions_page_created_idx
  on public.page_revisions(page_id, created_at desc);

create table if not exists public.site_settings (
  id text primary key check (id = 'global'),
  settings jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

-- Public can read display settings; only Super Admin can change them.
drop policy if exists "public reads global site settings" on public.site_settings;
create policy "public reads global site settings"
  on public.site_settings for select to anon, authenticated
  using (id = 'global');

drop policy if exists "super admin manages global site settings" on public.site_settings;
create policy "super admin manages global site settings"
  on public.site_settings for all to authenticated
  using (public.has_any_role(array['super_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin']::public.app_role[]));

-- Keep the existing Super Admin SELECT policy from migration 002. Add an INSERT
-- policy because the application writes snapshots before updating a page.
drop policy if exists "super admin creates page revisions" on public.page_revisions;
create policy "super admin creates page revisions"
  on public.page_revisions for insert to authenticated
  with check (public.has_any_role(array['super_admin']::public.app_role[]));

insert into public.site_settings(id, settings)
values (
  'global',
  '{"college_name":"CHITTAGONG COLLEGE","department_name":"DEPARTMENT OF MATHEMATICS","established":"Established 1869","notice_label":"Results Portal","address":"College Road, Chawkbazar, Chattogram, Bangladesh","primary_color":"#10243a","accent_color":"#176b72"}'::jsonb
)
on conflict (id) do nothing;
