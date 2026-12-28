# Proposal

## Why

Las palabras del diccionario solo se pueden añadir, corregir o borrar desde el panel de Supabase, y la
página no parece un diccionario: es una lista de tarjetas donde el autor se distingue únicamente por un
color, con poco contraste en el caso de César.

## What Changes

> **Cambian las políticas RLS, los permisos y el esquema de `Palabras`.** Los miembros podrán crear,
> editar y eliminar palabras, y `autor` pasa a ser obligatorio y a admitir solo «Mónica» o «César». La
> migración corrige los autores ya guardados sin tilde; no toca palabras ni definiciones. Un índice único
> impide guardar dos veces la misma palabra.

- **Gestión:** añadir, editar y borrar palabras desde la web. Los dos miembros pueden cambiar cualquiera,
  sea de quien sea. Palabra, definición y autor son obligatorios.
- **Palabras repetidas:** no se puede guardar una que ya existe; se avisa en el formulario.
- **Aspecto de diccionario:** una sola hoja con las palabras agrupadas por letra, una inicial grande en
  cada grupo y un índice alfabético para saltar entre ellos.
- **Autor:** su nombre junto a la palabra, además de su color (amarillo César, morado Mónica).
- **Búsqueda y filtro:** por texto, en la palabra y la definición, y por autor.
- **Mensajes:** carga, diccionario vacío, búsqueda sin resultados y errores en español.

**Fuera del cambio:** tipo de palabra, ejemplos y pronunciación; permisos distintos según el autor; diseño
y errores de Recetas y Viajes.

> **Pendiente para después:** la ventana (`WordDialog`) y la traducción de errores (`wordErrors.js`) nacen
> dentro del Diccionario. **Se harán comunes cuando se revisen Recetas y Viajes**; queda anotado en
> `docs/pendientes.md` y en los propios archivos.

## Capabilities

### New Capabilities

- `dictionary`: consultar, buscar y gestionar las palabras propias.

### Modified Capabilities

- `private-access`: las palabras dejan de ser de solo lectura para los miembros.

## Impact

- **Código:** `features/dictionary` y, para la letra cursiva, `index.html`.
- **Supabase:** una migración nueva y `seed.sql`, que hoy incluye una palabra sin autor.
- **Documentación:** `CLAUDE.md` y `docs/pendientes.md`.
- **Dependencias:** ninguna nueva.
