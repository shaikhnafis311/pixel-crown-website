-- Shop: products, variants, stock, orders, payments. Money is stored in paise (INR x 100).
create type order_status as enum ('pending','paid','processing','shipped','delivered','cancelled','refunded');
create type payment_status as enum ('created','paid','failed','refunded');
create sequence public.order_seq start 1001;

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 1 and 120),
  short_description text check (char_length(short_description) <= 300),
  description text,
  category text not null check (category in ('apparel','accessories','studio_essentials')),
  price_paise integer not null check (price_paise >= 0),
  currency text not null default 'INR' check (currency = 'INR'),
  is_published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index products_listing_idx on public.products (is_published, category, sort_order);

-- One row per sellable combination (colour / size / phone model). Stock lives here.
create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text not null unique,
  color text,
  size text check (size is null or size in ('XS','S','M','L','XL','XXL')),
  model text,
  stock integer not null default 0 check (stock >= 0),
  price_override_paise integer check (price_override_paise is null or price_override_paise >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index product_variants_combo_idx on public.product_variants
  (product_id, coalesce(color,''), coalesce(size,''), coalesce(model,''));

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null,
  storage_path text,
  alt_text text check (char_length(alt_text) <= 200),
  side text not null default 'front' check (side in ('front','back','detail')),
  color text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index product_images_product_idx on public.product_images (product_id, sort_order);

create table public.wishlists (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text,
  full_name text not null,
  phone text,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  postal_code text not null,
  country text not null default 'IN',
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index addresses_user_idx on public.addresses (user_id);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default ('PC-' || nextval('public.order_seq')),
  user_id uuid references auth.users(id) on delete set null,   -- null = guest checkout
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text,
  shipping_address jsonb not null,
  subtotal_paise bigint not null default 0,
  shipping_paise bigint not null default 0,
  total_paise bigint not null default 0,
  currency text not null default 'INR',
  status order_status not null default 'pending',
  payment_status payment_status not null default 'created',
  razorpay_order_id text unique,
  razorpay_payment_id text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index orders_user_idx on public.orders (user_id, created_at desc);
create index orders_status_idx on public.orders (status, created_at desc);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  variant_label text,
  unit_price_paise integer not null,
  quantity integer not null check (quantity > 0)
);
create index order_items_order_idx on public.order_items (order_id);

-- Webhook idempotency. Service role only.
create table public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'razorpay',
  event_id text not null unique,
  event_type text,
  payload jsonb not null,
  received_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['products','product_variants','orders'] loop
    execute format('create trigger %I_updated before update on public.%I for each row execute function public.set_updated_at()', t, t);
  end loop;
end $$;

-- Atomic order creation. Prices and stock come from the database, never from the browser.
create function public.create_order(p_email text, p_phone text, p_address jsonb, p_items jsonb, p_user uuid default null)
returns public.orders language plpgsql security definer set search_path = public as $$
declare it jsonb; v record; qty int; unit int; sub bigint := 0; ship bigint := 0; o public.orders; cfg jsonb;
begin
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then raise exception 'empty_cart'; end if;
  if jsonb_array_length(p_items) > 30 then raise exception 'too_many_items'; end if;
  insert into orders (user_id, email, phone, shipping_address) values (p_user, p_email, p_phone, p_address) returning * into o;
  for it in select * from jsonb_array_elements(p_items) loop
    qty := (it->>'quantity')::int;
    if qty is null or qty < 1 or qty > 10 then raise exception 'bad_quantity'; end if;
    select pv.id, pv.color, pv.size, pv.model, pv.stock, pv.is_active, pv.price_override_paise, p.name as pname, p.price_paise as pprice, p.is_published
      into v from product_variants pv join products p on p.id = pv.product_id
      where pv.id = (it->>'variant_id')::uuid for update of pv;
    if not found or not v.is_active or not v.is_published then raise exception 'unavailable'; end if;
    if v.stock < qty then raise exception 'insufficient_stock'; end if;
    update product_variants set stock = stock - qty where id = v.id;
    unit := coalesce(v.price_override_paise, v.pprice);
    insert into order_items (order_id, variant_id, product_name, variant_label, unit_price_paise, quantity)
      values (o.id, v.id, v.pname, concat_ws(' / ', v.color, v.size, v.model), unit, qty);
    sub := sub + unit::bigint * qty;
  end loop;
  select value into cfg from site_settings where key = 'shipping';
  if sub > 0 and not (jsonb_exists(cfg, 'free_over_paise') and sub >= (cfg->>'free_over_paise')::bigint) then
    ship := coalesce((cfg->>'flat_paise')::bigint, 0);
  end if;
  update orders set subtotal_paise = sub, shipping_paise = ship, total_paise = sub + ship where id = o.id returning * into o;
  return o;
end $$;

-- Cancels an unpaid order and returns its stock.
create function public.cancel_order(p_order uuid) returns void language plpgsql security definer set search_path = public as $$
declare oid uuid; r record;
begin
  update orders set status = 'cancelled' where id = p_order and status = 'pending' returning id into oid;
  if oid is null then return; end if;
  for r in select variant_id, quantity from order_items where order_id = p_order and variant_id is not null loop
    update product_variants set stock = stock + r.quantity where id = r.variant_id;
  end loop;
end $$;

-- Called after the payment signature or webhook has been verified.
create function public.mark_order_paid(p_rzp_order text, p_payment text) returns public.orders
language plpgsql security definer set search_path = public as $$
declare o public.orders;
begin
  update orders set payment_status = 'paid', razorpay_payment_id = p_payment,
    status = case when status = 'pending' then 'paid'::order_status else status end,
    note = case when status = 'cancelled' then 'Payment received after cancellation: review and refund or restore.' else note end
  where razorpay_order_id = p_rzp_order and payment_status <> 'paid' returning * into o;
  if o.id is null then select * into o from orders where razorpay_order_id = p_rzp_order; end if;
  return o;
end $$;

-- Releases stock held by unpaid orders. Schedule it (pg_cron or a cron-triggered route), e.g. every 10 minutes.
create function public.expire_pending_orders(p_minutes int default 30) returns int
language plpgsql security definer set search_path = public as $$
declare r record; n int := 0;
begin
  for r in select id from orders where status = 'pending' and payment_status = 'created' and created_at < now() - make_interval(mins => p_minutes) loop
    perform cancel_order(r.id); n := n + 1;
  end loop;
  return n;
end $$;

revoke execute on function public.create_order(text,text,jsonb,jsonb,uuid), public.cancel_order(uuid), public.mark_order_paid(text,text), public.expire_pending_orders(int) from public, anon, authenticated;
grant execute on function public.create_order(text,text,jsonb,jsonb,uuid), public.cancel_order(uuid), public.mark_order_paid(text,text), public.expire_pending_orders(int) to service_role;
