-- ============================================================================
-- CREATIVO TAPIZ - ESQUEMA COMPLETO (CON STORAGE PARA SUBIR FOTOS DESDE LA WEB)
-- ============================================================================

create table if not exists site_config (
  id int primary key default 1,
  brand_name text not null,
  instagram text not null,
  whatsapp text not null,
  whatsapp_display text not null default '099 160 534',
  email text not null default 'martingomella@gmail.com',
  hero_title text not null default 'Respaldos para sommier tapizados en telas Easy Clean',
  hero_subtitle text not null default 'Color a elección',
  check (id = 1)
);

create table if not exists catalog_models (
  id text primary key,
  sort_order int not null default 0,
  title text not null,
  nav_label text not null,
  description text not null,
  note text not null,
  images jsonb not null default '[]'::jsonb,
  prices jsonb not null default '[]'::jsonb
);

create table if not exists catalog_decoratives (
  id text primary key,
  sort_order int not null default 0,
  title text not null,
  price_text text not null,
  image_url text not null,
  alt_text text not null
);

create table if not exists catalog_info (
  id text primary key,
  sort_order int not null default 0,
  title text not null,
  body text not null
);

-- Permisos de tabla
grant usage on schema public to anon, authenticated;
grant select on table site_config, catalog_models, catalog_decoratives, catalog_info to anon;
grant all on table site_config, catalog_models, catalog_decoratives, catalog_info to authenticated;

-- RLS
alter table site_config enable row level security;
alter table catalog_models enable row level security;
alter table catalog_decoratives enable row level security;
alter table catalog_info enable row level security;

drop policy if exists "Lectura publica config" on site_config;
drop policy if exists "Admin edita config" on site_config;
create policy "Lectura publica config" on site_config for select using (true);
create policy "Admin edita config" on site_config for all to authenticated using (true) with check (true);

drop policy if exists "Lectura publica modelos" on catalog_models;
drop policy if exists "Admin edita modelos" on catalog_models;
create policy "Lectura publica modelos" on catalog_models for select using (true);
create policy "Admin edita modelos" on catalog_models for all to authenticated using (true) with check (true);

drop policy if exists "Lectura publica decorativos" on catalog_decoratives;
drop policy if exists "Admin edita decorativos" on catalog_decoratives;
create policy "Lectura publica decorativos" on catalog_decoratives for select using (true);
create policy "Admin edita decorativos" on catalog_decoratives for all to authenticated using (true) with check (true);

drop policy if exists "Lectura publica info" on catalog_info;
drop policy if exists "Admin edita info" on catalog_info;
create policy "Lectura publica info" on catalog_info for select using (true);
create policy "Admin edita info" on catalog_info for all to authenticated using (true) with check (true);

-- Bucket de Supabase Storage para subir fotos desde el equipo
insert into storage.buckets (id, name, public)
values ('catalog-images', 'catalog-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Imagenes publicas lectura" on storage.objects;
drop policy if exists "Admin sube imagenes" on storage.objects;
drop policy if exists "Admin actualiza imagenes" on storage.objects;
drop policy if exists "Admin borra imagenes" on storage.objects;

create policy "Imagenes publicas lectura" on storage.objects
  for select using (bucket_id = 'catalog-images');

create policy "Admin sube imagenes" on storage.objects
  for insert to authenticated with check (bucket_id = 'catalog-images');

create policy "Admin actualiza imagenes" on storage.objects
  for update to authenticated using (bucket_id = 'catalog-images');

create policy "Admin borra imagenes" on storage.objects
  for delete to authenticated using (bucket_id = 'catalog-images');

-- Recargar esquema
notify pgrst, 'reload schema';
