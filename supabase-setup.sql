create table if not exists public.products (
    id uuid primary key default gen_random_uuid(),
    name text not null check (char_length(name) between 1 and 120),
    category text not null check (category in ('Sarees', 'Kurtis')),
    price integer not null check (price > 0),
    image_url text not null,
    image_urls text[] not null default array[]::text[],
    is_new boolean not null default false,
    created_at timestamptz not null default now()
);

alter table public.products
    add column if not exists image_urls text[] not null default array[]::text[];

update public.products
set image_urls = array[image_url]
where cardinality(image_urls) = 0;

create table if not exists public.store_admins (
    user_id uuid primary key references auth.users (id) on delete cascade,
    created_at timestamptz not null default now()
);

create table if not exists public.category_images (
    category text primary key check (category in ('Hero', 'Sarees', 'Kurtis', 'New Arrivals')),
    image_url text not null
);

alter table public.category_images
    drop constraint if exists category_images_category_check;

alter table public.category_images
    add constraint category_images_category_check
    check (category in ('Hero', 'Sarees', 'Kurtis', 'New Arrivals'));

-- After creating the owner's user in Supabase Authentication, grant admin access:
-- insert into public.store_admins (user_id) values ('<AUTH_USER_UUID>');

alter table public.products enable row level security;
alter table public.store_admins enable row level security;
alter table public.category_images enable row level security;

create or replace function public.is_store_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from public.store_admins
        where user_id = (select auth.uid())
    );
$$;

revoke all on function public.is_store_admin() from public;
grant execute on function public.is_store_admin() to authenticated;

revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
revoke all on public.store_admins from anon, authenticated;
grant select on public.store_admins to authenticated;
revoke all on public.category_images from anon, authenticated;
grant select on public.category_images to anon, authenticated;
grant insert, update on public.category_images to authenticated;

drop policy if exists "Anyone can view products" on public.products;
create policy "Anyone can view products"
    on public.products for select
    using (true);

drop policy if exists "Store admins can insert products" on public.products;
create policy "Store admins can insert products"
    on public.products for insert to authenticated
    with check ((select public.is_store_admin()));

drop policy if exists "Store admins can update products" on public.products;
create policy "Store admins can update products"
    on public.products for update to authenticated
    using ((select public.is_store_admin()))
    with check ((select public.is_store_admin()));

drop policy if exists "Store admins can delete products" on public.products;
create policy "Store admins can delete products"
    on public.products for delete to authenticated
    using ((select public.is_store_admin()));

drop policy if exists "Store admins can view their own access" on public.store_admins;
create policy "Store admins can view their own access"
    on public.store_admins for select to authenticated
    using (user_id = (select auth.uid()));

drop policy if exists "Anyone can view category images" on public.category_images;
create policy "Anyone can view category images"
    on public.category_images for select
    using (true);

drop policy if exists "Store admins can insert category images" on public.category_images;
create policy "Store admins can insert category images"
    on public.category_images for insert to authenticated
    with check ((select public.is_store_admin()));

drop policy if exists "Store admins can update category images" on public.category_images;
create policy "Store admins can update category images"
    on public.category_images for update to authenticated
    using ((select public.is_store_admin()))
    with check ((select public.is_store_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
    'product-images',
    'product-images',
    true,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Store admins can upload product images" on storage.objects;
create policy "Store admins can upload product images"
    on storage.objects for insert to authenticated
    with check (
        bucket_id = 'product-images'
        and (select public.is_store_admin())
    );

drop policy if exists "Store admins can update product images" on storage.objects;
create policy "Store admins can update product images"
    on storage.objects for update to authenticated
    using (
        bucket_id = 'product-images'
        and (select public.is_store_admin())
    )
    with check (
        bucket_id = 'product-images'
        and (select public.is_store_admin())
    );

drop policy if exists "Store admins can delete product images" on storage.objects;
create policy "Store admins can delete product images"
    on storage.objects for delete to authenticated
    using (
        bucket_id = 'product-images'
        and (select public.is_store_admin())
    );
