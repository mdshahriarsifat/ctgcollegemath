-- Operational hardening and CMS revision history. Apply after 001_initial_schema.sql.
create table if not exists public.page_revisions (
 id bigint generated always as identity primary key,
 page_id uuid not null references public.pages(id) on delete cascade,
 slug text not null,
 title text not null,
 status public.publish_status not null,
 sections jsonb not null,
 changed_by uuid references auth.users(id),
 changed_at timestamptz not null default now()
);
alter table public.page_revisions enable row level security;
create policy "super admins read page revisions" on public.page_revisions for select to authenticated using (public.has_any_role(array['super_admin']::public.app_role[]));
create or replace function public.capture_page_revision() returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.page_revisions(page_id,slug,title,status,sections,changed_by)
 values(old.id,old.slug,old.title,old.status,old.sections,auth.uid());
 return new;
end; $$;
drop trigger if exists pages_revision_before_update on public.pages;
create trigger pages_revision_before_update before update on public.pages for each row execute function public.capture_page_revision();

-- Content editors may create/update drafts or submit for review, but cannot publish or archive.
drop policy if exists "editors manage news" on public.news_posts;
create policy "staff manage news" on public.news_posts for all to authenticated
 using (public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[]))
 with check (
  public.has_any_role(array['super_admin','department_staff']::public.app_role[])
  or (public.has_any_role(array['content_editor']::public.app_role[]) and status in ('draft','review'))
 );

-- Staff can retrieve private source files for verification; anonymous users cannot.
create policy "authorized staff read private department assets" on storage.objects for select to authenticated
 using (bucket_id='department-private' and public.has_any_role(array['super_admin','department_staff']::public.app_role[]));

-- Keep a server-side audit trail for high-value content mutations.
create or replace function public.write_content_audit() returns trigger language plpgsql security definer set search_path=public as $$
declare actor uuid; entity text; entity_id text; action_name text;
begin
 actor:=auth.uid(); entity:=tg_table_name;
 if tg_op='DELETE' then entity_id:=old.id::text; action_name:='delete';
 else entity_id:=new.id::text; action_name:=lower(tg_op); end if;
 insert into public.audit_logs(actor_id,action,entity_type,entity_id,summary)
 values(actor,action_name,entity,entity_id,entity||' record '||action_name);
 if tg_op='DELETE' then return old; else return new; end if;
end; $$;
do $$ declare t text; begin
 foreach t in array array['faculty_profiles','student_profiles','notices','news_posts','exam_sessions','student_results'] loop
  execute format('drop trigger if exists audit_%I on public.%I',t,t);
  execute format('create trigger audit_%I after insert or update or delete on public.%I for each row execute function public.write_content_audit()',t,t);
 end loop;
end $$;
