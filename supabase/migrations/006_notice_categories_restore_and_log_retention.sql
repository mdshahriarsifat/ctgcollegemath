-- CCMC corrections: user-defined notice categories, page restore support,
-- and automatic activity-log retention. Apply after migrations 001-005.

-- Legacy Routine pseudo-notices are kept for reference but removed from the
-- public Notice Board and from the category list. Their PDF files are not deleted.
update public.notices
set category = 'General',
    status = 'archived',
    updated_at = now()
where coalesce(category, '') ilike 'routine%';

-- Persistent category catalogue. Categories can be created by any authorized
-- notice uploader and then reused from the Admin autocomplete list.
create table if not exists public.notice_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (length(trim(name)) between 1 and 60),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.notice_categories enable row level security;

drop policy if exists "notice editors read notice categories" on public.notice_categories;
create policy "notice editors read notice categories"
  on public.notice_categories for select to authenticated
  using (public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[]));

drop policy if exists "notice editors create notice categories" on public.notice_categories;
create policy "notice editors create notice categories"
  on public.notice_categories for insert to authenticated
  with check (public.has_any_role(array['super_admin','department_staff','content_editor']::public.app_role[]));

grant select, insert on public.notice_categories to authenticated;

insert into public.notice_categories(name)
select distinct coalesce(nullif(trim(category), ''), 'General')
from public.notices
where coalesce(category, '') not ilike 'routine%'
on conflict (name) do nothing;
insert into public.notice_categories(name) values ('General') on conflict (name) do nothing;

-- Persist the chosen activity log retention period in the existing global settings row.
update public.site_settings
set settings = jsonb_set(
  coalesce(settings, '{}'::jsonb),
  '{activity_log_retention_days}',
  coalesce(settings->'activity_log_retention_days', '365'::jsonb),
  true
),
updated_at = now()
where id = 'global';

-- Run manually or from Supabase Cron. Authenticated callers must be Super Admin;
-- the scheduled database job runs without an auth.uid() and is owned by postgres.
create or replace function public.prune_old_activity_logs()
returns bigint
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_days integer;
  v_deleted bigint;
begin
  if auth.uid() is not null
     and not public.has_any_role(array['super_admin']::public.app_role[]) then
    raise exception 'Only Super Admins can clean up activity logs.';
  end if;

  select coalesce(nullif(settings->>'activity_log_retention_days', '')::integer, 365)
    into v_days
  from public.site_settings
  where id = 'global';

  v_days := greatest(30, least(coalesce(v_days, 365), 1095));

  delete from public.audit_logs
  where created_at < now() - make_interval(days => v_days);

  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$function$;

revoke all on function public.prune_old_activity_logs() from public, anon;
grant execute on function public.prune_old_activity_logs() to authenticated;

-- Enable pg_cron where available and schedule a daily 02:15 UTC cleanup.
-- If the extension is not available/enabled for the project, this migration still
-- succeeds and the Super Admin can enable Supabase Cron then rerun this section.
do $cron_install$
begin
  begin
    execute 'create extension if not exists pg_cron with schema pg_catalog';
  exception when others then
    raise notice 'Supabase Cron could not be enabled automatically: %', sqlerrm;
  end;
end;
$cron_install$;

do $cron_schedule$
declare
  v_job_id bigint;
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    begin
      execute 'select jobid from cron.job where jobname = $1 limit 1'
        into v_job_id using 'ccmc-prune-old-activity-logs';
      if v_job_id is not null then
        execute 'select cron.unschedule($1)' using v_job_id;
      end if;
      execute 'select cron.schedule($1, $2, $3)'
        into v_job_id
        using 'ccmc-prune-old-activity-logs', '15 2 * * *', 'select public.prune_old_activity_logs();';
      -- Supabase also retains pg_cron run-history rows. Keep only 30 days of those.
      execute 'select jobid from cron.job where jobname = $1 limit 1'
        into v_job_id using 'ccmc-cron-run-history-cleanup';
      if v_job_id is not null then
        execute 'select cron.unschedule($1)' using v_job_id;
      end if;
      execute 'select cron.schedule($1, $2, $3)'
        into v_job_id
        using 'ccmc-cron-run-history-cleanup', '30 2 * * *', 'delete from cron.job_run_details where end_time < now() - interval ''30 days'';';
      raise notice 'Scheduled CCMC activity cleanup and 30-day Cron run-history cleanup.';
    exception when others then
      raise notice 'Could not schedule CCMC activity-log cleanup: %', sqlerrm;
    end;
  else
    raise notice 'Enable pg_cron in Supabase Integrations > Cron, then rerun this migration to activate automatic cleanup.';
  end if;
end;
$cron_schedule$;
