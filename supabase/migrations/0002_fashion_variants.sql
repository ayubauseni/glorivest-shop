create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null,
  color_name text not null default 'Default',
  color_hex text not null default '#111111',
  sku text unique,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  created_at timestamptz not null default now(),
  unique(product_id, size, color_name)
);

alter table public.product_variants enable row level security;

create policy "variants of active products public read"
  on public.product_variants for select
  to anon, authenticated
  using (exists(select 1 from public.products p where p.id = product_id and p.status = 'active'));
