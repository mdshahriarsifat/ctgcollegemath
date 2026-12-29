-- CCMC enhancements: class routines, public contact form and PDF routine storage.
-- Apply after migrations 001 through 004 have completed successfully.

-- Class-wise PDF routine directory.
create table if not exists public.class_routines (
  id uuid primary key default gen_random_uuid(),
  class_name text not null check (length(trim(class_name)) between 2 and 120),
  session_label text not null check (length(trim(session_label)) between 2 and 80),
  academic_year text,
  description text,
  routine_path text not null,
  status public.publish_status not null default 'published',
  sort_order integer not null default 0,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint class_routines_class_session_unique unique (class_name, session_label)
);

create index if not exists class_routines_public_order_idx
  on public.class_routines(status, sort_order, class_name);

alter table public.class_routines enable row level security;

drop policy if exists "public reads published class routines" on public.class_routines;
create policy "public reads published class routines"
  on public.class_routines for select to anon, authenticated
  using (
    status = 'published'
    or public.has_any_role(array['super_admin','department_staff']::public.app_role[])
  );

drop policy if exists "department staff manage class routines" on public.class_routines;
create policy "department staff manage class routines"
  on public.class_routines for all to authenticated
  using (public.has_any_role(array['super_admin','department_staff']::public.app_role[]))
  with check (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));

grant select on public.class_routines to anon, authenticated;
grant insert, update, delete on public.class_routines to authenticated;

-- The public bucket also serves public PDF routines. Preserve existing image formats.
update storage.buckets
set file_size_limit = 26214400,
    allowed_mime_types = array['image/jpeg','image/png','image/webp','application/pdf']
where id = 'department-public';

-- Keep routine management restricted to department staff and Super Admins.
-- Existing 001/004 storage policies continue to decide who can upload/delete in this bucket.

-- Public contact submissions: visitors may insert, but only department staff and Super Admins can read/delete.
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (length(trim(name)) between 2 and 100),
  email text not null check (length(trim(email)) between 5 and 150),
  phone text check (phone is null or length(phone) <= 30),
  subject text not null check (length(trim(subject)) between 2 and 150),
  message text not null check (length(trim(message)) between 5 and 2000),
  created_at timestamptz not null default now()
);

-- Older installations may already have a contact_messages table from a
-- manually configured form. Ensure the optional phone column exists there too.
alter table public.contact_messages
  add column if not exists phone text;

create index if not exists contact_messages_created_idx
  on public.contact_messages(created_at desc);

alter table public.contact_messages enable row level security;

drop policy if exists "visitors submit contact messages" on public.contact_messages;
create policy "visitors submit contact messages"
  on public.contact_messages for insert to anon, authenticated
  with check (
    length(trim(name)) between 2 and 100
    and length(trim(email)) between 5 and 150
    and length(trim(subject)) between 2 and 150
    and length(trim(message)) between 5 and 2000
  );

drop policy if exists "department staff read contact messages" on public.contact_messages;
create policy "department staff read contact messages"
  on public.contact_messages for select to authenticated
  using (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));

drop policy if exists "department staff delete contact messages" on public.contact_messages;
create policy "department staff delete contact messages"
  on public.contact_messages for delete to authenticated
  using (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));

grant insert on public.contact_messages to anon, authenticated;
grant select, delete on public.contact_messages to authenticated;

-- Audit class routine changes in the existing audit log. The audit log's SELECT policy
-- from migration 001 remains Super Admin only.
do $$
begin
  if to_regprocedure('public.write_content_audit()') is not null then
    execute 'drop trigger if exists audit_class_routines on public.class_routines';
    execute 'create trigger audit_class_routines after insert or update or delete on public.class_routines for each row execute function public.write_content_audit()';
  end if;
end $$;

-- Explicit table grants; RLS remains responsible for role-level access.
grant select on public.audit_logs, public.page_revisions to authenticated;

-- Restrictive read guards also protect these areas if a permissive policy was
-- added manually in the project in the past.
drop policy if exists "restrict audit log reads to super admins" on public.audit_logs;
create policy "restrict audit log reads to super admins"
  on public.audit_logs as restrictive for select to authenticated
  using (public.has_any_role(array['super_admin']::public.app_role[]));

drop policy if exists "restrict page revision reads to super admins" on public.page_revisions;
create policy "restrict page revision reads to super admins"
  on public.page_revisions as restrictive for select to authenticated
  using (public.has_any_role(array['super_admin']::public.app_role[]));

drop policy if exists "restrict contact message reads to department staff" on public.contact_messages;
create policy "restrict contact message reads to department staff"
  on public.contact_messages as restrictive for select to authenticated
  using (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));

drop policy if exists "restrict contact message deletes to department staff" on public.contact_messages;
create policy "restrict contact message deletes to department staff"
  on public.contact_messages as restrictive for delete to authenticated
  using (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));
