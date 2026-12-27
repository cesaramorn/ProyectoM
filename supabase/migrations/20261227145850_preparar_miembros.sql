-- Lista de cuentas que pueden usar la web. Solo prepara: no quita ningún acceso.
--
-- Después de ejecutarla hay que añadir las cuentas, sin guardar sus datos en el repositorio.

-- La API no expone este esquema, así que la lista no se puede consultar ni cambiar desde la web.
create schema privado;
revoke all on schema privado from public;
grant usage on schema privado to authenticated;

create table privado.miembros (
  user_id uuid not null,
  constraint miembros_pkey primary key (user_id),
  constraint miembros_user_id_fkey foreign key (user_id) references auth.users (id) on delete cascade
);
comment on table privado.miembros is 'Cuentas que pueden ver y editar el contenido de la web.';

-- Sin políticas: nadie accede a través de RLS, aunque algún día se dieran permisos por error.
alter table privado.miembros enable row level security;
revoke all on table privado.miembros from public, anon, authenticated;

-- Se ejecuta con los permisos de su propietario para leer la lista sin dar acceso a ella.
create function privado.es_miembro()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from privado.miembros where user_id = (select auth.uid()));
$$;
comment on function privado.es_miembro() is 'Indica si la cuenta de la petición está en la lista de miembros.';

revoke all on function privado.es_miembro() from public, anon;
grant execute on function privado.es_miembro() to authenticated;

-- Necesaria para pedir enlaces temporales a las fotos de viajes.
create policy "Miembros leen fotos de viajes" on storage.objects
  for select to authenticated using (bucket_id = 'viajes' and (select privado.es_miembro()));
