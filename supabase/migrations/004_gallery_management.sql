-- Gallery CMS: event albums and photos for the Department of Mathematics website.
-- Apply this migration after 001_initial_schema.sql, 002_production_workflows.sql,
-- and 003_visual_editor_and_site_settings.sql.

create table if not exists public.gallery_events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(trim(title)) > 0),
  description text,
  event_date date,
  status public.publish_status not null default 'draft',
  sort_order integer not null default 0,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.gallery_events(id) on delete cascade,
  image_path text not null unique,
  caption text,
  sort_order integer not null default 0,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists gallery_events_public_order_idx
  on public.gallery_events(status, sort_order, event_date desc);
create index if not exists gallery_photos_event_order_idx
  on public.gallery_photos(event_id, sort_order, created_at);

alter table public.gallery_events enable row level security;
alter table public.gallery_photos enable row level security;

drop policy if exists "public reads published gallery events" on public.gallery_events;
create policy "public reads published gallery events"
  on public.gallery_events for select to anon, authenticated
  using (
    status = 'published'
    or public.has_any_role(array['super_admin','content_editor']::public.app_role[])
  );

drop policy if exists "gallery managers manage events" on public.gallery_events;
create policy "gallery managers manage events"
  on public.gallery_events for all to authenticated
  using (public.has_any_role(array['super_admin','content_editor']::public.app_role[]))
  with check (public.has_any_role(array['super_admin','content_editor']::public.app_role[]));

drop policy if exists "public reads photos from published gallery events" on public.gallery_photos;
create policy "public reads photos from published gallery events"
  on public.gallery_photos for select to anon, authenticated
  using (
    exists (
      select 1
      from public.gallery_events as event
      where event.id = gallery_photos.event_id
        and event.status = 'published'
    )
    or public.has_any_role(array['super_admin','content_editor']::public.app_role[])
  );

drop policy if exists "gallery managers manage photos" on public.gallery_photos;
create policy "gallery managers manage photos"
  on public.gallery_photos for all to authenticated
  using (public.has_any_role(array['super_admin','content_editor']::public.app_role[]))
  with check (public.has_any_role(array['super_admin','content_editor']::public.app_role[]));

-- Supabase's public-assets bucket already exists in migration 001. Keep its
-- current 10 MB image limit and MIME allow-list. The existing upload/update
-- policies already allow content_editor uploads. This grants that role delete
-- access only to the gallery/ folder, not to other public department assets.
drop policy if exists "admins delete department assets" on storage.objects;
drop policy if exists "department staff and gallery editors delete assets" on storage.objects;
create policy "department staff and gallery editors delete assets"
  on storage.objects for delete to authenticated
  using (
    (
      bucket_id = 'department-public'
      and (
        public.has_any_role(array['super_admin','department_staff']::public.app_role[])
        or (
          public.has_any_role(array['content_editor']::public.app_role[])
          and name like 'gallery/%'
        )
      )
    )
    or (
      bucket_id = 'department-private'
      and public.has_any_role(array['super_admin','department_staff']::public.app_role[])
    )
  );

-- Explicit grants; row-level security remains the authority for what each role can do.
grant select on public.gallery_events, public.gallery_photos to anon, authenticated;
grant insert, update, delete on public.gallery_events, public.gallery_photos to authenticated;

-- Include gallery changes in the existing audit log created by migration 002.
do $$
begin
  if to_regprocedure('public.write_content_audit()') is not null then
    execute 'drop trigger if exists audit_gallery_events on public.gallery_events';
    execute 'create trigger audit_gallery_events after insert or update or delete on public.gallery_events for each row execute function public.write_content_audit()';
    execute 'drop trigger if exists audit_gallery_photos on public.gallery_photos';
    execute 'create trigger audit_gallery_photos after insert or update or delete on public.gallery_photos for each row execute function public.write_content_audit()';
  end if;
end $$;
