alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.wishlists enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_events enable row level security;   -- no policies: service role only

create policy products_public on public.products for select to anon, authenticated using (is_published);
create policy variants_public on public.product_variants for select to anon, authenticated
  using (is_active and exists (select 1 from public.products p where p.id = product_id and p.is_published));
create policy images_public on public.product_images for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.is_published));

create policy products_staff on public.products for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy variants_staff on public.product_variants for all to authenticated using (public.is_staff()) with check (public.is_staff());
create policy images_staff on public.product_images for all to authenticated using (public.is_staff()) with check (public.is_staff());

create policy wishlists_own on public.wishlists for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy addresses_own on public.addresses for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Orders are created only by the server (service role). Customers read their own; staff read and update all.
create policy orders_read on public.orders for select to authenticated using (user_id = auth.uid() or public.is_staff());
create policy orders_staff_update on public.orders for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy order_items_read on public.order_items for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_staff())));

-- Product image storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('product-images', 'product-images', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;
create policy "public read product images" on storage.objects for select to anon, authenticated using (bucket_id = 'product-images');
create policy "staff manage product images" on storage.objects for all to authenticated
  using (bucket_id = 'product-images' and public.is_staff()) with check (bucket_id = 'product-images' and public.is_staff());
