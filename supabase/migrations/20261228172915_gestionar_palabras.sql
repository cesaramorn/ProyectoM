-- Permite a los miembros gestionar las palabras del diccionario desde la web.
--
-- Si hubiera un autor desconocido o palabras repetidas, falla sin cambiar nada.

-- Autores: se corrigen los guardados sin tilde y solo se admiten los dos nombres.

update public."Palabras" set autor = 'César' where lower(btrim(autor)) in ('cesar', 'césar');
update public."Palabras" set autor = 'Mónica' where lower(btrim(autor)) in ('monica', 'mónica');

alter table public."Palabras"
  alter column autor set not null,
  add constraint "Palabras_autor_check" check (autor in ('César', 'Mónica'));

-- Sin palabras repetidas. Las tildes sí cuentan: «papa» y «papá» son distintas.
create unique index "Palabras_palabra_unica" on public."Palabras" (lower(btrim(palabra)));

-- Permisos y políticas, iguales a los de las recetas: los dos editan todas las palabras.

grant insert, update, delete on table public."Palabras" to authenticated;

create policy "Miembros crean palabras" on public."Palabras"
  for insert to authenticated with check ((select privado.es_miembro()));
create policy "Miembros editan palabras" on public."Palabras"
  for update to authenticated
  using ((select privado.es_miembro())) with check ((select privado.es_miembro()));
create policy "Miembros eliminan palabras" on public."Palabras"
  for delete to authenticated using ((select privado.es_miembro()));
