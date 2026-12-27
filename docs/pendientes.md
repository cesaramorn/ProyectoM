# Pendientes

Lo próximo que hay que hacer, en orden. Al terminar algo, se borra de aquí: el historial está en git.

## Siguiente tarea: terminar la base de datos

El MCP, la migración inicial y los datos inventados ya están; los dos proyectos coinciden. Falta:

- El desarrollador crea un usuario de prueba en el proyecto de desarrollo (Authentication → Users →
  Add user, con *Auto Confirm User*) y prueba la web con `npm run dev`.
- Decidir las correcciones del informe de permisos y hacerlas con OpenSpec, junto con la protección
  de rutas. No guardar en git detalles de fallos sin resolver.

## Después

- Actualizar `react-router`: `npm audit` avisa de la versión actual.
- Borrar la imagen antigua al cambiar la foto de una receta o eliminarla.
- Etiquetas de recetas con comillas o llaves: `toPgArray` no las escapa.
- Textos del login en español y `lang="es"` en `index.html`.
- Probar con sesión iniciada y datos reales que se crean, editan y borran recetas.
