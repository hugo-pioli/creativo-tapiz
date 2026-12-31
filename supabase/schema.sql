-- Creativo Tapiz - Esquema SQL para Supabase
-- Ejecutá este script en SQL Editor de tu proyecto Supabase

-- 1. Tabla de configuración del sitio (incluye datos de contacto reales)
create table if not exists site_config (
  id int primary key default 1,
  brand_name text not null,
  instagram text not null,
  whatsapp text not null,
  whatsapp_display text not null,
  email text not null,
  hero_title text not null,
  hero_subtitle text not null,
  check (id = 1)
);

-- 2. Tabla de modelos de respaldos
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

-- 3. Tabla de decorativos (almohadones)
create table if not exists catalog_decoratives (
  id text primary key,
  sort_order int not null default 0,
  title text not null,
  price_text text not null,
  image_url text not null,
  alt_text text not null
);

-- 4. Tabla de condiciones ("Antes de pedir")
create table if not exists catalog_info (
  id text primary key,
  sort_order int not null default 0,
  title text not null,
  body text not null
);

-- Habilitar Row Level Security (RLS)
alter table site_config enable row level security;
alter table catalog_models enable row level security;
alter table catalog_decoratives enable row level security;
alter table catalog_info enable row level security;

-- Políticas de lectura pública
create policy "Lectura publica config" on site_config for select using (true);
create policy "Lectura publica modelos" on catalog_models for select using (true);
create policy "Lectura publica decorativos" on catalog_decoratives for select using (true);
create policy "Lectura publica info" on catalog_info for select using (true);

-- Políticas de edición solo para administrador autenticado
create policy "Admin edita config" on site_config for all using (auth.role() = 'authenticated');
create policy "Admin edita modelos" on catalog_models for all using (auth.role() = 'authenticated');
create policy "Admin edita decorativos" on catalog_decoratives for all using (auth.role() = 'authenticated');
create policy "Admin edita info" on catalog_info for all using (auth.role() = 'authenticated');

-- Datos iniciales reales de Creativo Tapiz
insert into site_config (id, brand_name, instagram, whatsapp, whatsapp_display, email, hero_title, hero_subtitle)
values (
  1,
  'Creativo Tapiz',
  'creativotapiz',
  '59899160534',
  '099 160 534',
  'contacto@creativotapiz.com.uy',
  'Respaldos para sommier tapizados en telas Easy Clean',
  'Color a elección'
)
on conflict (id) do update set
  whatsapp = excluded.whatsapp,
  whatsapp_display = excluded.whatsapp_display;

insert into catalog_models (id, sort_order, title, nav_label, description, note, images, prices)
values
(
  'liso', 1, 'Liso minimalista y Botones', 'Liso y Botones',
  'Aéreo para colgar de 60 cm de altura, o entero hasta el piso de 1,20 m de altura total, dividido en 60 cm liso y 60 cm acolchonado.',
  'Tapizado Easy Clean',
  '[{"src":"/img/liso.webp","alt":"Liso minimalista","caption":"Liso minimalista"},{"src":"/img/botones.webp","alt":"Botones","caption":"Botones"}]'::jsonb,
  '[{"label":"1 plaza","width":"0,90 m","price":"$3.990"},{"label":"Plaza y media","width":"1,10 m","price":"$4.990"},{"label":"Dos plazas","width":"1,40 m","price":"$5.990"},{"label":"Queen","width":"1,60 m","price":"$6.990"},{"label":"King","width":"1,80 m","price":"$7.990"},{"label":"Extra king","width":"2,00 m","price":"$8.990"}]'::jsonb
),
(
  'paneles', 2, 'Paneles', 'Paneles',
  'Aéreo para colgar de 60 cm de altura, o entero hasta el piso de 1,20 m de altura total, dividido en 60 cm liso y 60 cm acolchonado.',
  'Tapizado Easy Clean',
  '[{"src":"/img/paneles.webp","alt":"Paneles"}]'::jsonb,
  '[{"label":"1 plaza","width":"0,90 m","price":"$4.990"},{"label":"Plaza y media","width":"1,10 m","price":"$5.990"},{"label":"Dos plazas","width":"1,40 m","price":"$6.990"},{"label":"Queen","width":"1,60 m","price":"$7.990"},{"label":"King","width":"1,80 m","price":"$8.990"},{"label":"Extra king","width":"2,00 m","price":"$9.990"}]'::jsonb
),
(
  'brenna', 3, 'Brenna', 'Brenna',
  'Aéreo para colgar de 60 cm de altura, o entero hasta el piso de 1,20 m de altura total, dividido en 60 cm liso y 60 cm acolchonado.',
  'Tapizado Easy Clean',
  '[{"src":"/img/brenna.webp","alt":"Brenna"}]'::jsonb,
  '[{"label":"1 plaza","width":"0,90 m","price":"$5.990"},{"label":"Plaza y media","width":"1,10 m","price":"$6.990"},{"label":"Dos plazas","width":"1,40 m","price":"$7.990"},{"label":"Queen","width":"1,60 m","price":"$8.990"},{"label":"King","width":"1,80 m","price":"$9.990"},{"label":"Extra king","width":"2,00 m","price":"$10.990"}]'::jsonb
),
(
  'bali', 4, 'Bali', 'Bali',
  'Aéreo para colgar, de 60 cm de altura.',
  'Tapizado Easy Clean',
  '[{"src":"/img/bali.webp","alt":"Bali"}]'::jsonb,
  '[{"label":"1 plaza","width":"1,00 m","price":"$5.990"},{"label":"Plaza y media","width":"1,20 m","price":"$6.990"},{"label":"Dos plazas","width":"1,40 m","price":"$7.990"},{"label":"Queen","width":"1,60 m","price":"$8.990"},{"label":"King","width":"1,80 m","price":"$9.990"},{"label":"Extra king","width":"2,00 m","price":"$10.990"}]'::jsonb
),
(
  'arco', 5, 'Arco', 'Arco',
  '100% acolchonado. Aéreo para colgar de 60 cm de altura, o entero y acolchonado hasta el piso de 1,20 m de altura.',
  'Tapizado Easy Clean',
  '[{"src":"/img/arco.webp","alt":"Arco"}]'::jsonb,
  '[{"label":"1 plaza","width":"0,90 m","price":"$6.990"},{"label":"Plaza y media","width":"1,10 m","price":"$7.990"},{"label":"Dos plazas","width":"1,40 m","price":"$8.990"},{"label":"Queen","width":"1,60 m","price":"$9.990"},{"label":"King","width":"1,80 m","price":"$10.990"},{"label":"Extra king","width":"2,00 m","price":"$11.990"}]'::jsonb
),
(
  'vanilas', 6, 'Vanilas', 'Vanilas',
  'Aéreo para colgar, de 70 cm de altura. Disponible desnivelado o recto.',
  'Tapizado Easy Clean',
  '[{"src":"/img/van-des.webp","alt":"Desnivelado","caption":"Desnivelado"},{"src":"/img/van-rec.webp","alt":"Recto","caption":"Recto"}]'::jsonb,
  '[{"label":"1 plaza","width":"1,00 m","price":"$7.990"},{"label":"Plaza y media","width":"1,20 m","price":"$8.990"},{"label":"Dos plazas","width":"1,40 m","price":"$9.990"},{"label":"Queen","width":"1,60 m","price":"$10.990"},{"label":"King","width":"1,80 m","price":"$11.990"},{"label":"Extra king","width":"2,00 m","price":"$12.990"}]'::jsonb
),
(
  'liso-funda', 7, '2 en 1 liso', '2 en 1 liso',
  'Tapizado liso de 1,20 m de altura que ya incluye una funda desmontable en tela tusor.',
  'Tapizado Easy Clean + funda en tusor',
  '[{"src":"/img/funda-liso.webp","alt":"2 en 1 liso"}]'::jsonb,
  '[{"label":"1 plaza","width":"0,90 m","price":"$9.990"},{"label":"Plaza y media","width":"1,10 m","price":"$10.990"},{"label":"Dos plazas","width":"1,40 m","price":"$11.990"},{"label":"Queen","width":"1,60 m","price":"$12.990"},{"label":"King","width":"1,80 m","price":"$13.990"},{"label":"Extra king","width":"2,00 m","price":"$14.990"}]'::jsonb
),
(
  'arco-funda', 8, '2 en 1 arco', '2 en 1 arco',
  'Tapizado arco de 1,20 m de altura que ya incluye una funda desmontable en tela tusor.',
  'Tapizado Easy Clean + funda en tusor',
  '[{"src":"/img/funda-arco.webp","alt":"2 en 1 arco"}]'::jsonb,
  '[{"label":"1 plaza","width":"0,90 m","price":"$10.990"},{"label":"Plaza y media","width":"1,10 m","price":"$11.990"},{"label":"Dos plazas","width":"1,40 m","price":"$12.990"},{"label":"Queen","width":"1,60 m","price":"$13.990"},{"label":"King","width":"1,80 m","price":"$14.990"},{"label":"Extra king","width":"2,00 m","price":"$15.990"}]'::jsonb
)
on conflict (id) do nothing;

insert into catalog_decoratives (id, sort_order, title, price_text, image_url, alt_text)
values
('ec', 1, 'En telas Easy Clean', '2 unidades $1.490', '/img/almohadon-ec.webp', 'Almohadón en telas easy clean'),
('tusor', 2, 'En tusor', '2 unidades $1.990', '/img/almohadon-tusor.webp', 'Almohadón en tusor')
on conflict (id) do nothing;

insert into catalog_info (id, sort_order, title, body)
values
('altura', 1, 'Altura a medida', 'La altura se puede modificar con previa coordinación en la mayoría de los modelos.'),
('fabricacion', 2, 'Fabricación', 'De 7 a 10 días hábiles, según el modelo y la demanda del momento.'),
('sena', 3, 'Seña', 'Dentro de Montevideo se solicita una seña del 30% para comenzar. El saldo se puede abonar en domicilio contra entrega.'),
('pagos', 4, 'Medios de pago', 'Efectivo, débito, transferencia y Mercado Pago hasta en 12 pagos (dependiendo de la tarjeta). Con Mercado Pago el valor tiene un 10% de recargo.'),
('envios', 5, 'Envíos', 'Dentro de Montevideo el envío cuesta $390. Al interior despachamos por agencia DAC.')
on conflict (id) do nothing;
