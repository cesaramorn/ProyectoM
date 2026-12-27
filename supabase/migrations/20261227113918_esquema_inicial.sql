-- Esquema inicial, reconstruido desde los catálogos de producción.
--
-- Reproduce lo que ya había, sin corregir nada: las mejoras van en migraciones posteriores.
-- NO ejecutar en producción, donde todo esto ya existe.

-- Tablas

create table public."Cartas" (
  id uuid not null default gen_random_uuid(),
  titulo text not null,
  autor text not null,
  fecha text not null,
  contenido text not null,
  constraint "Cartas_pkey" primary key (id)
);
comment on table public."Cartas" is 'Cartas escritas por Mónica o César.';

create table public."Palabras" (
  id uuid not null default gen_random_uuid(),
  palabra text not null,
  autor text,
  definicion text,
  constraint "Palabras_pkey" primary key (id)
);
comment on table public."Palabras" is 'Palabras que forman parte del vocabulario de César y Mónica.';

create table public."Planes" (
  id uuid not null default gen_random_uuid(),
  descripcion text not null,
  completado boolean not null,
  constraint "Planes_pkey" primary key (id)
);
comment on table public."Planes" is 'Planes para hacer con César.';

create table public."Recetas" (
  id uuid not null default gen_random_uuid(),
  titulo text not null,
  descripcion text,
  ingredientes jsonb,
  preparacion jsonb,
  tiempo smallint,
  imagen text,
  etiquetas text,
  constraint "Recetas_pkey" primary key (id)
);
comment on table public."Recetas" is 'Recetas para las comidas de la semana de César y Mónica';

create table public."Viajes" (
  id uuid not null default gen_random_uuid(),
  nombre text not null default ''::text,
  fecha text not null default ''::text,
  descripcion text not null default ''::text,
  imagen text not null default ''::text,
  constraint "Viajes_pkey" primary key (id)
);
comment on table public."Viajes" is 'Viajes realizados por César y Mónica.';

-- Permisos: son los que Supabase da por defecto. Quien limita el acceso es RLS.

grant all on table
  public."Cartas", public."Palabras", public."Planes", public."Recetas", public."Viajes"
  to anon, authenticated, service_role;

alter table public."Cartas" enable row level security;
alter table public."Palabras" enable row level security;
alter table public."Planes" enable row level security;
alter table public."Recetas" enable row level security;
alter table public."Viajes" enable row level security;

-- Políticas de las tablas. Aunque el nombre diga "pública", todas exigen sesión iniciada.

create policy "Permitir lectura pública" on public."Cartas"
  for select to authenticated using (auth.uid() is not null);

create policy "Permitir lectura pública" on public."Palabras"
  for select to authenticated using (auth.uid() is not null);

create policy "Permitir lectura pública de viajes" on public."Viajes"
  for select to authenticated using (auth.uid() is not null);

create policy "Permitir lectura pública" on public."Planes"
  for select to authenticated using (auth.uid() is not null);
create policy "Permitir inserción pública" on public."Planes"
  for insert to authenticated with check (auth.uid() is not null);
create policy "Permitir actualización pública" on public."Planes"
  for update to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "Permitir eliminación pública" on public."Planes"
  for delete to authenticated using (auth.uid() is not null);

create policy "Permitir lectura pública" on public."Recetas"
  for select to authenticated using (auth.uid() is not null);
create policy "Permitir inserción pública" on public."Recetas"
  for insert to authenticated with check (auth.uid() is not null);
create policy "Permitir actualización pública" on public."Recetas"
  for update to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "Permitir eliminación pública" on public."Recetas"
  for delete to authenticated using (auth.uid() is not null);

-- Cambios en tiempo real

alter publication supabase_realtime add table public."Planes";

-- Almacenamiento: buckets públicos con un máximo de 8 MB por archivo

insert into storage.buckets (id, name, public, file_size_limit)
values
  ('viajes', 'viajes', true, 8388608),
  ('recetas', 'recetas', true, 8388608);

create policy "Leer Imagen hwdgoh_0" on storage.objects
  for select to authenticated using (bucket_id = 'recetas'::text);
create policy "Insertar imágenes hwdgoh_0" on storage.objects
  for insert to authenticated with check (bucket_id = 'recetas'::text);
create policy "Actualizar imágenes hwdgoh_0" on storage.objects
  for update to authenticated using (bucket_id = 'recetas'::text);
create policy "Borra imágenes hwdgoh_0" on storage.objects
  for delete to authenticated using (bucket_id = 'recetas'::text);
create policy "Borra imágenes hwdgoh_1" on storage.objects
  for select to authenticated using (bucket_id = 'recetas'::text);
