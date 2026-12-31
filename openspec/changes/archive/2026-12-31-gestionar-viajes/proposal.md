# Proposal

## Why

Los viajes solo se pueden añadir, corregir o borrar desde el panel de Supabase y admiten una única foto. La
página es una lista de tarjetas iguales, sin la personalidad que ya tiene el Diccionario.

## What Changes

> **Cambian el esquema, los permisos y las políticas RLS de `Viajes`, y las políticas de Storage del bucket
> `viajes`.** Los miembros podrán crear, editar y eliminar viajes y subir y borrar sus fotos. La columna
> `imagenes` (de 1 a 8 fotos) sustituye a `imagen`, que se elimina en una segunda migración, cuando la web
> nueva ya esté publicada. Los viajes guardados conservan su foto.

- **Gestión:** añadir, editar y borrar viajes desde la web. Nombre, mes, año y al menos una foto son
  obligatorios; la descripción es opcional.
- **Varias fotos:** entre 1 y 8 por viaje. Se pueden elegir varias a la vez, quitarlas y ordenarlas; la
  primera es la portada. Se reducen en el navegador antes de subirlas, para que no pesen.
- **Álbum por años:** postales con portada, nombre y mes, agrupadas bajo su año.
- **Viaje abierto:** ventana amplia con las fotos, que se pasan deslizando, con flechas o con el teclado, y el
  texto. Tiene su propia dirección, así que «atrás» lo cierra sin salir de la página.
- **Mensajes:** carga, álbum vacío, viaje inexistente y errores en español.
- **Piezas comunes:** la ventana, la confirmación de borrado y la traducción de errores del Diccionario pasan
  a ser compartidas, como estaba previsto. El Diccionario no cambia para el usuario.

**Fuera del cambio:** diseño, ventana y errores de Recetas; pies de foto; mapa; días concretos; ordenar
arrastrando; búsqueda; y reducir las fotos ya subidas.

## Capabilities

### New Capabilities

- `travels`: consultar el álbum de viajes, ver sus fotos y gestionarlos.

### Modified Capabilities

- `private-access`: los viajes dejan de ser de solo lectura para los miembros.
- `private-images`: límites de las fotos de viajes y eliminación de las que dejan de usarse.

## Impact

- **Código:** `features/travel`, casi nuevo; `features/dictionary` y `features/recipes`, por las piezas que
  pasan a `src/components/` y `src/utils/`; y la ruta de viajes en `App.jsx`.
- **Supabase:** dos migraciones, una antes y otra después de publicar, y `seed.sql`.
- **Documentación:** `CLAUDE.md` y `docs/pendientes.md`.
- **Dependencias:** ninguna nueva.
