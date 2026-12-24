-- Storage buckets and policies
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('project-media', 'project-media', true, 52428800, array['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm']),
  ('team-photos',   'team-photos',   true, 5242880,  array['image/jpeg','image/png','image/webp']),
  ('resumes',       'resumes',       false, 5242880, array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

create policy "public read media" on storage.objects for select to anon, authenticated
  using (bucket_id in ('project-media','team-photos'));

create policy "staff manage media" on storage.objects for all to authenticated
  using (bucket_id in ('project-media','team-photos') and public.is_staff())
  with check (bucket_id in ('project-media','team-photos') and public.is_staff());

-- Resumes are private: staff may read (the app serves short-lived signed URLs); uploads happen server-side.
create policy "staff read resumes" on storage.objects for select to authenticated
  using (bucket_id = 'resumes' and public.is_staff());
