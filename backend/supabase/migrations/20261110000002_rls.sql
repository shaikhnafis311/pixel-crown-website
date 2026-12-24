-- Row Level Security
create function public.is_staff() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid()) $$;
create function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.team_members enable row level security;
alter table public.services enable row level security;
alter table public.enquiries enable row level security;
alter table public.job_listings enable row level security;
alter table public.job_applications enable row level security;
alter table public.site_content enable row level security;
alter table public.site_settings enable row level security;
alter table public.rate_limits enable row level security;  -- no policies: service role only

-- profiles
create policy profiles_read on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy profiles_admin_write on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- public read of published content
create policy projects_public on public.projects for select to anon, authenticated using (is_published);
create policy media_public on public.project_media for select to anon, authenticated
  using (exists (select 1 from public.projects p where p.id = project_id and p.is_published));
create policy team_public on public.team_members for select to anon, authenticated using (is_published);
create policy services_public on public.services for select to anon, authenticated using (is_published);
create policy jobs_public on public.job_listings for select to anon, authenticated using (status = 'open');
create policy content_public on public.site_content for select to anon, authenticated using (true);
create policy settings_public on public.site_settings for select to anon, authenticated using (true);

-- staff manage content (also lets staff see unpublished rows)
do $$ declare t text; begin
  foreach t in array array['projects','project_media','team_members','services','job_listings','site_content','site_settings'] loop
    execute format('create policy %I on public.%I for all to authenticated using (public.is_staff()) with check (public.is_staff())', t || '_staff', t);
  end loop;
end $$;

-- confidential records: no public policies at all. Public forms insert through the server (service role).
create policy enquiries_staff_read on public.enquiries for select to authenticated using (public.is_staff());
create policy enquiries_staff_update on public.enquiries for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy enquiries_admin_delete on public.enquiries for delete to authenticated using (public.is_admin());

create policy applications_staff_read on public.job_applications for select to authenticated using (public.is_staff());
create policy applications_staff_update on public.job_applications for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy applications_admin_delete on public.job_applications for delete to authenticated using (public.is_admin());
