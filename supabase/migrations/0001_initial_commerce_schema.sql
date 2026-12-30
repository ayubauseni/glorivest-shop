-- Initial commerce schema foundation. Apply only after creating the intended Supabase project.
create extension if not exists pgcrypto;

create type public.product_status as enum ('draft','active','archived');
create type public.order_status as enum ('pending_payment','paid','processing','shipped','delivered','cancelled','refunded');
create type public.payment_status as enum ('pending','succeeded','failed','refunded');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  sku text unique,
  description text not null default '',
  status public.product_status not null default 'draft',
  price_minor bigint not null check (price_minor >= 0),
  currency char(3) not null default 'USD',
  compare_at_price_minor bigint check (compare_at_price_minor is null or compare_at_price_minor >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index products_active_category_idx on public.products(category_id, created_at desc) where status = 'active';

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique(product_id, storage_path)
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  recipient_name text not null,
  line1 text not null,
  line2 text,
  city text not null,
  region text,
  postal_code text,
  country_code char(2) not null,
  phone text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index addresses_user_idx on public.addresses(user_id);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  status public.order_status not null default 'pending_payment',
  currency char(3) not null,
  subtotal_minor bigint not null check (subtotal_minor >= 0),
  shipping_minor bigint not null default 0 check (shipping_minor >= 0),
  tax_minor bigint not null default 0 check (tax_minor >= 0),
  discount_minor bigint not null default 0 check (discount_minor >= 0),
  total_minor bigint not null check (total_minor >= 0),
  shipping_address jsonb not null,
  idempotency_key text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index orders_user_created_idx on public.orders(user_id, created_at desc);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  sku text,
  unit_price_minor bigint not null check (unit_price_minor >= 0),
  quantity integer not null check (quantity > 0),
  line_total_minor bigint not null check (line_total_minor >= 0)
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  provider text not null,
  provider_reference text not null unique,
  status public.payment_status not null default 'pending',
  amount_minor bigint not null check (amount_minor >= 0),
  currency char(3) not null,
  provider_payload jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete restrict,
  quantity_delta integer not null check (quantity_delta <> 0),
  reason text not null,
  reference text,
  actor_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.inventory_movements enable row level security;

create policy "profiles read own" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "profiles update own" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "active categories public read" on public.categories for select to anon, authenticated using (is_active);
create policy "active products public read" on public.products for select to anon, authenticated using (status = 'active');
create policy "images of active products public read" on public.product_images for select to anon, authenticated using (exists(select 1 from public.products p where p.id = product_id and p.status = 'active'));
create policy "addresses read own" on public.addresses for select to authenticated using (auth.uid() = user_id);
create policy "addresses insert own" on public.addresses for insert to authenticated with check (auth.uid() = user_id);
create policy "addresses update own" on public.addresses for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "addresses delete own" on public.addresses for delete to authenticated using (auth.uid() = user_id);
create policy "orders read own" on public.orders for select to authenticated using (auth.uid() = user_id);
create policy "order items read own orders" on public.order_items for select to authenticated using (exists(select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "payments read own orders" on public.payments for select to authenticated using (exists(select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
-- No client write policies for orders, payments, inventory or admin-managed catalogue.
-- Server-side service operations must enforce admin roles and use narrowly scoped RPCs.
