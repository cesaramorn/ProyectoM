# Proposal

## Why

La web guarda contenido personal de dos personas. El acceso debe depender de quién es cada cuenta,
no solo de haber iniciado sesión, y lo mismo debe valer para las fotos y las páginas internas.

## What Changes

> **Cambian el esquema, las políticas RLS y los buckets.** Son dos migraciones: se prueban en
> desarrollo y el desarrollador las ejecuta en producción.

- **Lista de miembros:** solo las cuentas incluidas en ella leen y modifican datos.
- **Permisos mínimos:** sin sesión no hay ningún permiso sobre las tablas; con sesión, solo los que
  cada tabla necesita. Se retira GraphQL, que la web no usa.
- **BREAKING. Fotos privadas:** los buckets `recetas` y `viajes` dejan de ser públicos y la web pide
  enlaces temporales. Los enlaces directos antiguos dejan de funcionar.
- **Subidas:** solo JPG, PNG, WebP, GIF o AVIF, hasta 8 MB, con un aviso claro si no se cumple.
- **Fotos sin uso:** al cambiar la foto de una receta o eliminarla, se borra el archivo.
- **Páginas internas:** sin sesión llevan al login y, tras entrar, a la página que se pedía.
- **Orden en las políticas:** nombres que digan lo que hacen, sin duplicados.
- **Registro cerrado:** ajuste del panel de Supabase, a cargo del desarrollador.

**Fuera del cambio:** pantalla para gestionar miembros, permisos distintos para cada persona,
páginas para `Cartas` y `Planes`, etiquetas con comillas, traducción del login y actualización de
`react-router`. Siguen en `docs/pendientes.md` las que ya estaban.

## Capabilities

### New Capabilities

- `private-access`: quién puede ver y modificar el contenido, y qué ocurre sin sesión.
- `private-images`: cómo se muestran, suben y eliminan las fotos privadas.

### Modified Capabilities

Ninguna.

## Impact

- **Supabase:** tablas, políticas, permisos, buckets, extensión `pg_graphql` y ajustes de registro.
- **Código:** `App.jsx`, `features/auth`, `features/recipes`, `features/travel` y una utilidad común
  en `src/utils/`.
- **Datos:** no se modifica ninguna fila de recetas, viajes, palabras, cartas ni planes.
- **Dependencias:** ninguna nueva.
