# Tasks

## 1. Lista de miembros (desarrollo)

- [x] 1.1 Crear y aplicar en desarrollo la migración A (`preparar_miembros`); verificar que `authenticated` puede ejecutar `privado.es_miembro()` y no puede leer `privado.miembros`
- [x] 1.2 Añadir el usuario de prueba a la lista en desarrollo, sin guardar su identificador en git; verificar que la función devuelve verdadero para él y falso para otro identificador
- [x] 1.3 Explicar en `CLAUDE.md` la lista de miembros y cómo añadir una cuenta; verificar que el SQL documentado funciona en desarrollo

## 2. Páginas internas

- [x] 2.1 Crear la función que decide entre esperar, ir al login o mostrar la página, con sus tests; verificar con `npm test`
- [x] 2.2 Crear `RequireAuth` y usarlo en `App.jsx`; verificar en el navegador que sin sesión las tres páginas llevan al login y que recargar con sesión no
- [x] 2.3 Volver a la página solicitada tras el login; verificar entrando desde recetas y desde el login directo
- [x] 2.4 Actualizar en `CLAUDE.md` y en el JSDoc de `Principal.jsx` lo que dicen sobre las rutas sin guarda; verificar que no quedan menciones con una búsqueda

## 3. Fotos

- [x] 3.1 Crear `src/utils/storageImages.js` con tests de URL del bucket, URL ajena, sin imagen, nombre con espacios y fallo al firmar; verificar con `npm test`
- [x] 3.2 Usarlo en recetas y mostrar `imagenUrl` en la tarjeta y el formulario; verificar con un test que al editar se guarda `imagen` y nunca el enlace temporal
- [x] 3.3 Usarlo en viajes, mostrando la tarjeta sin foto si no hay enlace; verificar con tests de `travelsApi.js`
- [x] 3.4 Validar tipo y tamaño antes de subir, con mensajes en español; verificar con tests de tipo no válido, límite exacto y exceso
- [x] 3.5 Borrar la foto anterior al cambiarla y al eliminar la receta, y la nueva si falla el guardado; verificar con tests de cada caso y del fallo de borrado
- [x] 3.6 Actualizar en `CLAUDE.md` el funcionamiento de las fotos y quitar de `docs/pendientes.md` el borrado de imágenes antiguas; verificar revisando el diff

## 4. Cierre de accesos (desarrollo)

- [x] 4.1 Crear y aplicar en desarrollo la migración B (`limitar_acceso`); verificar que se detiene con la lista vacía y se aplica con el usuario de prueba
- [x] 4.2 Comprobar lectura y escritura en las cinco tablas como miembro, como no miembro y sin sesión; verificar que coincide con `private-access`
- [x] 4.3 Comprobar los avisos de seguridad y rendimiento de Supabase en desarrollo; verificar que no hay ninguno sin explicar

## 5. Verificación conjunta en desarrollo

- [x] 5.1 Ejecutar `npm run lint`, `npm test` y `npm run build`; verificar que terminan sin errores
- [x] 5.2 Probar en el navegador, en escritorio y por debajo de 768px, el login, las tres páginas y crear, editar y eliminar una receta con foto; verificar que la dirección pública de la foto no la muestra
- [x] 5.3 El desarrollador prueba el cambio y da el visto bueno para producción

## 6. Producción (con el visto bueno del desarrollador)

- [x] 6.1 El desarrollador cierra el registro en Authentication; verificar en el panel que está desactivado
- [x] 6.2 El desarrollador ejecuta la migración A y añade las dos cuentas; verificar que la lista tiene exactamente dos
- [x] 6.3 Publicar la web cuando el desarrollador lo pida; verificar que se ven los datos y las fotos
- [x] 6.4 El desarrollador ejecuta la migración B; verificar la web con las dos cuentas
- [x] 6.5 Comparar los catálogos de los dos proyectos y revisar los avisos de producción; verificar que coinciden y que no queda ninguno sin explicar

## Workflow follow-up

- Archivar el cambio con `/openspec-archive-change` cuando producción esté comprobada.
