# Pendientes

Lo próximo que hay que hacer, en orden. Al terminar algo, se borra de aquí: el historial está en git.

- Terminar `gestionar-viajes` (`openspec/changes/gestionar-viajes/tasks.md`): comprobar la web publicada con
  sesión iniciada y, después, eliminar con una migración la columna `Viajes.imagen`.
- Etiquetas de recetas con comillas o llaves: `toPgArray` no las escapa.
- Probar con sesión iniciada y datos reales que se crean, editan y borran recetas.
- Revisar el diseño de Recetas para igualarlo al resto, con las variables de color de `App.css`.
- Usar en Recetas las piezas comunes: `Dialog` en lugar del modal de `RecipeForm`, `ConfirmDelete` en lugar
  de `window.confirm` y `supabaseErrors.js`, porque hoy muestra los errores de Supabase tal cual, en inglés.
