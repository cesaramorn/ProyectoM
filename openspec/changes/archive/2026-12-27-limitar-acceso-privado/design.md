# Design

## Context

Motivación en `proposal.md`. Condicionantes:

- No hay backend: la protección real está en Supabase. La guarda de rutas solo mejora el uso.
- El repositorio no debe contener emails ni identificadores de cuentas.
- `imagen` guarda la URL pública completa. En producción, todas las que hay apuntan a los buckets
  propios y sus archivos son JPG o PNG.
- Una funcionalidad no importa de otra y solo los `*Api.js` usan `supabaseClient`.

## Goals / Non-Goals

**Goals:** no interrumpir la web en ningún paso, no modificar filas existentes y poder volver atrás.

**Non-Goals:** roles, invitaciones o un sistema de permisos general.

## Decisions

### 1. Tabla de miembros en un esquema no expuesto

`privado.miembros (user_id uuid primary key references auth.users on delete cascade)` y la función
`privado.es_miembro()`, `stable`, `security definer` y con `search_path` vacío. `authenticated` puede
ejecutar la función, pero no leer la tabla. Las políticas usan `(select privado.es_miembro())`, que
se evalúa una vez por consulta y no por fila.

Descartado: escribir los identificadores en las políticas (quedarían en git y serían distintos en
cada proyecto); un dato en el perfil del usuario (menos visible, y el token tarda en reflejarlo);
confiar solo en cerrar el registro (todo dependería de un ajuste del panel).

### 2. Dos migraciones

- **A, `preparar_miembros`:** esquema, tabla, función y lectura del bucket `viajes` para miembros,
  necesaria para firmar enlaces. No quita nada.
- **B, `limitar_acceso`:** sustituye las políticas, ajusta permisos, cierra los buckets y retira
  `pg_graphql`. Empieza comprobando que hay miembros y se detiene si la lista está vacía.

Una sola migración dejaría la web sin datos o sin fotos hasta registrar miembros y publicar.

### 3. Permisos

- `anon`: ninguno sobre las tablas de `public`.
- `authenticated`: `select` en las cinco; además `insert`, `update` y `delete` en `Recetas` y `Planes`.
- Las tablas futuras creadas por `postgres` nacen sin permisos para ambos: cada migración los da.
- Almacenamiento: los miembros leen los dos buckets, y suben y borran en `recetas`. Se retira la
  política de actualización, porque la web nunca sobrescribe archivos.

### 4. Enlaces temporales sin cambiar lo guardado

`imagen` conserva su formato y sirve de referencia. Al cargar, la página recibe también `imagenUrl`,
un enlace firmado de 8 horas. Los componentes muestran `imagenUrl`; al guardar se usa `imagen`, para
no almacenar nunca un enlace que caduca.

`src/utils/storageImages.js` obtiene la ruta a partir de la URL y añade `imagenUrl` a las filas. La
función que firma la recibe como parámetro, porque no puede importar `supabaseClient`. Las imágenes
que no son del bucket, como las de `seed.sql`, se dejan igual. Los enlaces se piden en un solo lote.

Descartado: guardar solo la ruta (obliga a modificar datos reales y complica volver atrás).

### 5. Borrado de fotos

Primero se guarda o elimina la receta y después se borra el archivo. Un fallo deja como mucho un
archivo sin uso, nunca una receta sin foto. Si falla el guardado, se borra el archivo recién subido.

### 6. Guarda de rutas

`features/auth/RequireAuth.jsx` envuelve el layout en `App.jsx`: espera mientras `loading`, y sin
sesión redirige a `/login` con la ruta solicitada en el estado de navegación. La decisión va en una
función pura para probarla sin añadir dependencias. Un parámetro en la URL se descartó porque habría
que validar destinos externos.

## Risks / Trade-offs

- [Quedarse sin acceso por no estar en la lista] → La migración B no se aplica con la lista vacía, y
  se revisa antes que estén las dos cuentas.
- [Una página abierta más de 8 horas pierde fotos] → Se recuperan al recargar.
- [El navegador vuelve a descargar las fotos, porque el enlace cambia] → Asumible con este volumen.
- [Copias de fotos en la caché de Supabase] → Pueden seguir visibles un tiempo tras el cierre.
- [Un miembro nuevo exige un paso manual] → Es lo buscado: son dos personas.

## Migration Plan

En producción, y en este orden. Los pasos de Supabase los hace el desarrollador:

1. Cerrar el registro en el panel. Puede hacerse ya: no depende de lo demás.
2. Ejecutar la migración A.
3. Añadir las dos cuentas a `privado.miembros` y comprobar que hay exactamente dos.
4. Publicar la web. Los enlaces temporales también funcionan con buckets públicos.
5. Ejecutar la migración B y comprobar la web con las dos cuentas.

**Vuelta atrás:** si falla el paso 5, volver a marcar los buckets como públicos o restaurar las
políticas anteriores, tomadas de la migración inicial. La web nueva funciona con ambas situaciones.
