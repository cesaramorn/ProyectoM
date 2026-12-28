# Pendientes

Lo próximo que hay que hacer, en orden. Al terminar algo, se borra de aquí: el historial está en git.

- Etiquetas de recetas con comillas o llaves: `toPgArray` no las escapa.
- Probar con sesión iniciada y datos reales que se crean, editan y borran recetas.
- Publicar el diccionario nuevo (cambio `gestionar-diccionario` de OpenSpec): ya probado en
  desarrollo. El desarrollador ejecuta en producción `20261228172915_gestionar_palabras.sql` y **después**
  se publica la web.
- Revisar el diseño de Recetas y Viajes para igualarlo al del inicio, el acceso y el Diccionario, con las
  variables de color de `App.css`.
- Recetas muestra los errores de Supabase tal cual, en inglés: traducirlos por su código, y revisar si pasa
  lo mismo en Viajes.

> **IMPORTANTE al revisar Recetas y Viajes: hacer comunes la ventana y los errores del Diccionario.**
> Hoy viven en `features/dictionary/` porque solo los usa esa página. Hay que **moverlos, no copiarlos**:
>
> - `WordDialog.jsx` y su CSS → `src/components/`, y usarlo en lugar del modal de `RecipeForm` y de
>   `window.confirm`.
> - `wordErrors.js` → `src/utils/`, separando los códigos comunes de los mensajes propios del Diccionario.
