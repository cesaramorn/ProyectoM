-- Permite a los miembros gestionar los viajes desde la web, con entre 1 y 8 fotos cada uno.
--
-- `imagen` se conserva para la web publicada; la elimina una migración posterior.
-- Si hubiera un viaje sin foto o con una fecha en otro formato, falla sin cambiar nada.

-- El orden del array es el de las fotos y la primera es la portada.
alter table public."Viajes" add column imagenes text[];
update public."Viajes" set imagenes = array[imagen];

-- `cardinality` y no `array_length`, que con un array vacío da nulo y dejaría pasar el `check`.
alter table public."Viajes"
  alter column imagenes set not null,
  add constraint "Viajes_imagenes_check" check (
    cardinality(imagenes) between 1 and 8
    and array_position(imagenes, null) is null
    and array_position(imagenes, '') is null
  ),
  add constraint "Viajes_nombre_check" check (btrim(nombre) <> ''),
  add constraint "Viajes_fecha_check" check (
    fecha ~* '^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de [0-9]{4}$'
  );

-- Permisos y políticas, iguales a los de las recetas.

grant insert, update, delete on table public."Viajes" to authenticated;

create policy "Miembros crean viajes" on public."Viajes"
  for insert to authenticated with check ((select privado.es_miembro()));
create policy "Miembros editan viajes" on public."Viajes"
  for update to authenticated
  using ((select privado.es_miembro())) with check ((select privado.es_miembro()));
create policy "Miembros eliminan viajes" on public."Viajes"
  for delete to authenticated using ((select privado.es_miembro()));

-- Fotos. Sin política de edición porque la web nunca sobrescribe archivos.

create policy "Miembros suben fotos de viajes" on storage.objects
  for insert to authenticated with check (bucket_id = 'viajes' and (select privado.es_miembro()));
create policy "Miembros eliminan fotos de viajes" on storage.objects
  for delete to authenticated using (bucket_id = 'viajes' and (select privado.es_miembro()));
