-- Pixel Crown Studios: core schema
create type app_role as enum ('admin','editor');
create type project_category as enum ('games','ai_applications','software','experiments','upcoming');
create type project_status as enum ('concept','in_development','beta','released','on_hold');
create type media_kind as enum ('image','video','video_link');
create type enquiry_category as enum ('business_enquiry','project_collaboration','partnership','general_enquiry','other');
create type enquiry_status as enum ('new','read','resolved');
create type employment_type as enum ('full_time','part_time','contract','internship','freelance');
create type job_status as enum ('open','closed');
create type application_status as enum ('new','reviewed','shortlisted','rejected');

create function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- Staff accounts (rows are created manually for people who exist in auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 100),
  role app_role not null default 'editor',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 1 and 120),
  short_description text check (char_length(short_description) <= 300),
  description text,
  category project_category not null,
  status project_status not null default 'concept',
  technologies text[] not null default '{}',
  features text[] not null default '{}',
  logo_url text,
  thumbnail_url text,
  release_date date,
  external_url text check (external_url is null or external_url ~* '^https?://'),
  download_url text check (download_url is null or download_url ~* '^https?://'),
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index projects_public_idx on public.projects (is_published, is_featured);
create index projects_category_idx on public.projects (category);

create table public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  kind media_kind not null default 'image',
  url text not null,
  storage_path text,
  alt_text text check (char_length(alt_text) <= 200),
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index project_media_project_idx on public.project_media (project_id, sort_order);

create table public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  designation text not null check (char_length(designation) <= 100),
  bio text check (char_length(bio) <= 1500),
  photo_url text,
  social_links jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index team_members_order_idx on public.team_members (sort_order);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) <= 100),
  description text check (char_length(description) <= 500),
  icon text,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (char_length(phone) <= 30),
  category enquiry_category not null,
  subject text not null check (char_length(subject) between 3 and 150),
  message text not null check (char_length(message) between 10 and 5000),
  status enquiry_status not null default 'new',
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index enquiries_status_idx on public.enquiries (status, created_at desc);
create index enquiries_email_idx on public.enquiries (email);
create index enquiries_search_idx on public.enquiries
  using gin (to_tsvector('simple', full_name || ' ' || subject || ' ' || message));

create table public.job_listings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(title) <= 120),
  description text not null,
  required_skills text[] not null default '{}',
  employment_type employment_type not null default 'full_time',
  location text,
  status job_status not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index job_listings_status_idx on public.job_listings (status);

create table public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.job_listings(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (char_length(phone) <= 30),
  cover_note text check (char_length(cover_note) <= 3000),
  resume_path text not null,
  status application_status not null default 'new',
  ip_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index job_applications_job_idx on public.job_applications (job_id, created_at desc);

create table public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- updated_at triggers
do $$ declare t text; begin
  foreach t in array array['profiles','projects','team_members','services','enquiries','job_listings','job_applications','site_content','site_settings'] loop
    execute format('create trigger %I_updated before update on public.%I for each row execute function public.set_updated_at()', t, t);
  end loop;
end $$;

-- Database-backed rate limiting (called only by the server with the service role)
create table public.rate_limits (
  key text primary key,
  window_start timestamptz not null,
  hits int not null
);
create function public.check_rate_limit(p_key text, p_limit int, p_window int)
returns boolean language plpgsql security definer set search_path = public as $$
declare r public.rate_limits;
begin
  insert into public.rate_limits (key, window_start, hits) values (p_key, now(), 1)
  on conflict (key) do update set
    hits = case when public.rate_limits.window_start < now() - make_interval(secs => p_window) then 1 else public.rate_limits.hits + 1 end,
    window_start = case when public.rate_limits.window_start < now() - make_interval(secs => p_window) then now() else public.rate_limits.window_start end
  returning * into r;
  return r.hits <= p_limit;
end $$;
revoke execute on function public.check_rate_limit(text,int,int) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text,int,int) to service_role;
