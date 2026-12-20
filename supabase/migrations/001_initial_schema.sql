-- Department of Mathematics, Chittagong College
-- Apply through Supabase SQL Editor or Supabase CLI.
create extension if not exists pgcrypto;

create type public.app_role as enum ('super_admin','department_staff','content_editor','read_only');
create type public.publish_status as enum ('draft','review','published','archived');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.app_role not null default 'read_only',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.current_user_role()
returns public.app_role language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() and is_active = true $$;

create or replace function public.has_any_role(allowed public.app_role[])
returns boolean language sql stable security definer set search_path = public
as $$ select coalesce(public.current_user_role() = any(allowed), false) $$;

create table public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  status public.publish_status not null default 'draft',
  sections jsonb not null default '[]'::jsonb,
  seo_title text,
  seo_description text,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.faculty_profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  designation text,
  employment_status text,
  biography text,
  education jsonb not null default '[]'::jsonb,
  research_interests text[] not null default '{}',
  email text,
  phone text,
  office_location text,
  photo_path text,
  display_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.student_profiles (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  roll_number text not null,
  registration_number text not null,
  programme text not null,
  session text not null,
  year_level text,
  email text,
  photo_path text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  unique(roll_number, registration_number, session)
);

create table public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  category text,
  file_path text,
  published_on date,
  expires_on date,
  status public.publish_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  body text,
  image_path text,
  category text,
  published_on date,
  status public.publish_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.exam_sessions (
  id uuid primary key default gen_random_uuid(),
  session text not null,
  programme text not null,
  year_level text not null,
  exam_name text not null,
  source_file_path text,
  source_file_type text,
  import_status text not null default 'uploaded' check (import_status in ('uploaded','processing','needs_review','approved','published','failed')),
  grading_rules jsonb not null default '{}'::jsonb,
  uploaded_by uuid references auth.users(id),
  approved_by uuid references auth.users(id),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique(session, programme, year_level, exam_name)
);

create table public.student_results (
  id uuid primary key default gen_random_uuid(),
  exam_session_id uuid not null references public.exam_sessions(id) on delete cascade,
  student_name text not null,
  roll_number text not null,
  registration_number text not null,
  programme text not null,
  year_level text not null,
  session text not null,
  exam_name text not null,
  gpa numeric(4,2),
  result_status text not null,
  subjects jsonb not null default '[]'::jsonb,
  extraction_confidence numeric(5,4),
  verified_by uuid references auth.users(id),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  unique(exam_session_id, roll_number, registration_number)
);
create index student_results_lookup_idx on public.student_results (session, exam_name, roll_number, registration_number);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  summary text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.pages enable row level security;
alter table public.faculty_profiles enable row level security;
alter table public.student_profiles enable row level security;
alter table public.notices enable row level security;
alter table public.news_posts enable row level security;
alter table public.exam_sessions enable row level security;
alter table public.student_results enable row level security;
alter table public.audit_logs enable row level security;

-- Profiles: users can read their own profile; only Super Admin can manage roles.
create policy "read own profile" on public.profiles for select to authenticated using (id = auth.uid() or public.has_any_role(array['super_admin']::public.app_role[]));
create policy "super admin manages profiles" on public.profiles for all to authenticated using (public.has_any_role(array['super_admin']::public.app_role[])) with check (public.has_any_role(array['super_admin']::public.app_role[]));

-- Public visitors can read published pages; authenticated editors can read drafts.
create policy "public reads published pages" on public.pages for select to anon, authenticated using (status = 'published' or public.has_any_role(array['super_admin','department_staff','content_editor','read_only']::public.app_role[]));
create policy "admins manage all pages" on public.pages for all to authenticated using (public.has_any_role(array['super_admin']::public.app_role[])) with check (public.has_any_role(array['super_admin']::public.app_role[]));
-- Page layout and global page publishing are reserved for Super Administrators in this starter.

-- Faculty and notices: published records are public. Staff can manage assigned operational data.
create policy "public reads published faculty" on public.faculty_profiles for select to anon, authenticated using (status = 'published' or public.has_any_role(array['super_admin','department_staff','content_editor','read_only']::public.app_role[]));
create policy "staff manage faculty" on public.faculty_profiles for all to authenticated using (public.has_any_role(array['super_admin','department_staff']::public.app_role[])) with check (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));
create policy "public reads published notices" on public.notices for select to anon, authenticated using (status = 'published');
create policy "staff manage notices" on public.notices for all to authenticated using (public.has_any_role(array['super_admin','department_staff']::public.app_role[])) with check (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));
create policy "public reads published news" on public.news_posts for select to anon, authenticated using (status = 'published');
create policy "editors manage news" on public.news_posts for all to authenticated using (public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[])) with check (public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[]));

-- Student personal data, exam imports, results and audit logs are never publicly selectable.
create policy "staff manage student directory" on public.student_profiles for all to authenticated using (public.has_any_role(array['super_admin','department_staff']::public.app_role[])) with check (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));
create policy "staff manage exam sessions" on public.exam_sessions for all to authenticated using (public.has_any_role(array['super_admin','department_staff']::public.app_role[])) with check (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));
create policy "staff manage student results" on public.student_results for all to authenticated using (public.has_any_role(array['super_admin','department_staff']::public.app_role[])) with check (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));
create policy "admins read audit logs" on public.audit_logs for select to authenticated using (public.has_any_role(array['super_admin']::public.app_role[]));
create policy "authenticated append audit logs" on public.audit_logs for insert to authenticated with check (actor_id = auth.uid());

-- Storage buckets should be created as private by default. Public assets only in department-public.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values
 ('department-public','department-public',true,10485760,array['image/jpeg','image/png','image/webp']),
 ('department-private','department-private',false,52428800,array['image/jpeg','image/png','image/webp','application/pdf','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','application/vnd.ms-excel'])
on conflict (id) do nothing;
create policy "public reads public department assets" on storage.objects for select to anon, authenticated using (bucket_id='department-public');
create policy "staff upload department assets" on storage.objects for insert to authenticated with check (bucket_id in ('department-public','department-private') and public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[]));
create policy "staff update department assets" on storage.objects for update to authenticated using (bucket_id in ('department-public','department-private') and public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[])) with check (bucket_id in ('department-public','department-private') and public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[]));
create policy "admins delete department assets" on storage.objects for delete to authenticated using (public.has_any_role(array['super_admin','department_staff']::public.app_role[]));

-- IMPORTANT: Create the first Super Admin manually using the Supabase SQL editor after creating
-- that user's Auth account. Never expose the service-role key in frontend code.
-- insert into public.profiles (id, full_name, role) values ('AUTH-USER-UUID','Name','super_admin');

-- Privacy-preserving public lookup throttling. The edge function stores only a hash of the client IP.
create table public.result_lookup_attempts (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  attempted_at timestamptz not null default now()
);
create index result_lookup_attempts_ip_time_idx on public.result_lookup_attempts(ip_hash, attempted_at desc);
alter table public.result_lookup_attempts enable row level security;
-- No direct client policies: only the service-role edge function can access this table.
