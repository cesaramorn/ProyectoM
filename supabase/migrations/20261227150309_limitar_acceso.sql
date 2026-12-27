-- Limita el contenido y las fotos a las cuentas de `privado.miembros`.
--
-- Antes de ejecutarla: añadir las cuentas a la lista y publicar la web que usa enlaces temporales.

-- Con la lista vacía nadie podría entrar, así que se detiene sin cambiar nada.
do $$
begin
  if not exists (select 1 from privado.miembros) then
    raise exception 'La lista privado.miembros está vacía: añade las cuentas antes de limitar el acceso.';
  end if;
end;
$$;

-- Permisos: sin sesión, ninguno; con sesión, solo los que usa cada tabla.

revoke all on table
  public."Cartas", public."Palabras", public."Planes", public."Recetas", public."Viajes"
  from anon, authenticated;
grant select on table
  public."Cartas", public."Palabras", public."Planes", public."Recetas", public."Viajes"
  to authenticated;
grant insert, update, delete on table public."Planes", public."Recetas" to authenticated;

-- Las tablas nuevas nacen cerradas: cada migración da los permisos que necesite.
alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated;

-- Políticas de las tablas. El `select` evalúa la función una vez por consulta y no por fila.

drop policy "Permitir lectura pública" on public."Cartas";
drop policy "Permitir lectura pública" on public."Palabras";
drop policy "Permitir lectura pública de viajes" on public."Viajes";
drop policy "Permitir lectura pública" on public."Planes";
drop policy "Permitir inserción pública" on public."Planes";
drop policy "Permitir actualización pública" on public."Planes";
drop policy "Permitir eliminación pública" on public."Planes";
drop policy "Permitir lectura pública" on public."Recetas";
drop policy "Permitir inserción pública" on public."Recetas";
drop policy "Permitir actualización pública" on public."Recetas";
drop policy "Permitir eliminación pública" on public."Recetas";

create policy "Miembros leen cartas" on public."Cartas"
  for select to authenticated using ((select privado.es_miembro()));

create policy "Miembros leen palabras" on public."Palabras"
  for select to authenticated using ((select privado.es_miembro()));

create policy "Miembros leen viajes" on public."Viajes"
  for select to authenticated using ((select privado.es_miembro()));

create policy "Miembros leen planes" on public."Planes"
  for select to authenticated using ((select privado.es_miembro()));
create policy "Miembros crean planes" on public."Planes"
  for insert to authenticated with check ((select privado.es_miembro()));
create policy "Miembros editan planes" on public."Planes"
  for update to authenticated
  using ((select privado.es_miembro())) with check ((select privado.es_miembro()));
create policy "Miembros eliminan planes" on public."Planes"
  for delete to authenticated using ((select privado.es_miembro()));

create policy "Miembros leen recetas" on public."Recetas"
  for select to authenticated using ((select privado.es_miembro()));
create policy "Miembros crean recetas" on public."Recetas"
  for insert to authenticated with check ((select privado.es_miembro()));
create policy "Miembros editan recetas" on public."Recetas"
  for update to authenticated
  using ((select privado.es_miembro())) with check ((select privado.es_miembro()));
create policy "Miembros eliminan recetas" on public."Recetas"
  for delete to authenticated using ((select privado.es_miembro()));

-- Fotos. No hay política de edición porque la web nunca sobrescribe archivos.

drop policy "Leer Imagen hwdgoh_0" on storage.objects;
drop policy "Insertar imágenes hwdgoh_0" on storage.objects;
drop policy "Actualizar imágenes hwdgoh_0" on storage.objects;
drop policy "Borra imágenes hwdgoh_0" on storage.objects;
drop policy "Borra imágenes hwdgoh_1" on storage.objects;

create policy "Miembros leen fotos de recetas" on storage.objects
  for select to authenticated using (bucket_id = 'recetas' and (select privado.es_miembro()));
create policy "Miembros suben fotos de recetas" on storage.objects
  for insert to authenticated with check (bucket_id = 'recetas' and (select privado.es_miembro()));
create policy "Miembros eliminan fotos de recetas" on storage.objects
  for delete to authenticated using (bucket_id = 'recetas' and (select privado.es_miembro()));

update storage.buckets
set
  public = false,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
where id in ('recetas', 'viajes');

-- La web no usa GraphQL, que además muestra la estructura de las tablas.
drop extension if exists pg_graphql;
