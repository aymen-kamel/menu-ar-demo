-- Menu AR : à coller dans Supabase → SQL Editor → Run (une seule fois)

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  currency text not null default 'DT',
  created_at timestamptz not null default now()
);

create table if not exists public.dishes (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  category text,
  description text,
  price numeric(10,3),
  model_url text,
  model_path text,
  poster_url text,
  poster_path text,
  scale real not null default 1,
  size_cm real,
  available boolean not null default true,
  position int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists dishes_restaurant_idx on public.dishes(restaurant_id, position);

alter table public.restaurants enable row level security;
alter table public.dishes enable row level security;

-- Tout le monde peut lire le menu
create policy "lecture publique restaurants" on public.restaurants for select using (true);
create policy "lecture publique plats" on public.dishes for select using (true);

-- Seul l'admin connecté peut modifier
create policy "admin restaurants" on public.restaurants for all to authenticated using (true) with check (true);
create policy "admin plats" on public.dishes for all to authenticated using (true) with check (true);

-- Stockage des fichiers 3D et des images (bucket public en lecture)
insert into storage.buckets (id, name, public, file_size_limit)
values ('menu', 'menu', true, 52428800)
on conflict (id) do nothing;

create policy "admin upload menu" on storage.objects for insert to authenticated with check (bucket_id = 'menu');
create policy "admin update menu" on storage.objects for update to authenticated using (bucket_id = 'menu');
create policy "admin delete menu" on storage.objects for delete to authenticated using (bucket_id = 'menu');
