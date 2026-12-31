# Tasks

## 1. Piezas comunes

- [x] 1.1 Mover `WordDialog` a `src/components/Dialog`, con variante ancha y los estilos de botones y campos; verificar en el navegador que el formulario del Diccionario se ve y funciona igual
- [x] 1.2 Mover `DeleteWord` a `src/components/ConfirmDelete` con textos y acción por props; verificar confirmar, cancelar y fallo en el Diccionario
- [x] 1.3 Mover a `src/components/` el aviso con «Reintentar» y el botón principal del Diccionario; verificar que se ven igual
- [x] 1.4 Separar los códigos comunes de `wordErrors.js` en `src/utils/supabaseErrors.js`; verificar con sus tests y los del Diccionario
- [x] 1.5 Mover `imageFile.js` a `src/utils/`, con el tamaño máximo como parámetro; verificar con tests de 8 y 30 MB y que Recetas sigue limitando a 8
- [x] 1.6 Extraer de `addImageUrls` la firma de una lista de URLs; verificar que los tests actuales pasan sin cambios y añadir los de la función nueva
- [x] 1.7 Actualizar `docs/pendientes.md` y las rutas de `CLAUDE.md`; verificar que solo queda pendiente lo de Recetas

## 2. Base de datos (desarrollo)

- [x] 2.1 Crear y aplicar la migración `gestionar_viajes` (columna, restricciones, permisos, políticas de tabla y de Storage) y guardarla en `supabase/migrations/`; verificar que coincide con `list_migrations` y que cada viaje conserva su foto
- [x] 2.2 Pasar `seed.sql` a `imagenes`, con un viaje de varias fotos y otro de una; verificar que se puede ejecutar dos veces
- [x] 2.3 Verificar con SQL, deshaciendo los cambios, que un miembro crea, edita y elimina; que otra cuenta no puede, tampoco con las fotos; y que se rechazan 0 y 9 fotos y una fecha con otro formato
- [x] 2.4 Actualizar en `CLAUDE.md` la tabla `Viajes`, el orden de las fotos y sus límites; verificar que coincide con el esquema

## 3. Lógica y consultas

- [x] 3.1 Añadir a `date.js` la composición de «marzo de 2024»; verificar con tests de ida y vuelta de los doce meses
- [x] 3.2 Crear `travels.js` con la agrupación por año y el orden; verificar con tests, incluidos dos viajes del mismo mes
- [x] 3.3 Añadir la limpieza y la validación; verificar con tests de campos vacíos, fecha futura y 0, 1, 8 y 9 fotos
- [x] 3.4 Crear `resizeImage.js`; verificar con tests el cálculo del tamaño (horizontal, vertical y pequeña) y, en el navegador, la orientación y la ausencia de metadatos
- [x] 3.5 Adaptar `fetchTravels` a varias fotos; verificar con tests de foto no disponible y error de Supabase
- [x] 3.6 Crear `saveTravel` y `deleteTravel`; verificar con tests de alta, edición, orden, foto quitada, fallo de subida, rechazo, conexión perdida, viaje inexistente y fallo al borrar archivos
- [x] 3.7 Añadir los mensajes de error propios de viajes; verificar con tests

## 4. Consulta

- [x] 4.1 Rehacer `Travel` y `TravelCard` como álbum por años, con carga, error con reintento y álbum vacío; verificar cada estado en el navegador
- [x] 4.2 Crear `PhotoCarousel`; verificar deslizar, botones, teclado, primera y última, una sola foto y foto vertical
- [x] 4.3 Crear `TravelViewer` y la ruta `/travel/:id?`; verificar «atrás», dirección directa, viaje inexistente, Escape y vuelta del foco

## 5. Gestión

- [x] 5.1 Crear `PhotoPicker`; verificar elegir varias, quitar, ordenar, exceso de 8 y archivo no válido
- [x] 5.2 Crear `TravelForm` y conectarlo para añadir y editar; verificar validación, doble pulsación y que un fallo conserva datos y fotos
- [x] 5.3 Conectar el borrado con `ConfirmDelete`; verificar confirmar, cancelar y fallo de conexión

## 6. Verificación y publicación

- [x] 6.1 Lint, tests y build sin errores
- [x] 6.2 Recorrer en el navegador, en escritorio y por debajo de 768px, viajes completo, también con teclado, y repasar Diccionario y Recetas
- [x] 6.3 **Desarrollador:** probar el cambio en desarrollo con sesión iniciada, también subiendo fotos desde un móvil, y dar el visto bueno
- [x] 6.4 **Desarrollador:** ejecutar `gestionar_viajes` en el editor SQL de producción, antes de publicar la web
- [x] 6.5 Publicar cuando el desarrollador lo pida; verificar que la web muestra los viajes con sus fotos
- [x] 6.6 Después de publicar, aplicar `quitar_imagen_viajes` en desarrollo y guardarla; verificar que la página sigue funcionando
- [ ] 6.7 **Desarrollador:** ejecutar `quitar_imagen_viajes` en producción
- [ ] 6.8 Comprobar que los catálogos de los dos proyectos coinciden

## Workflow follow-up

- Al archivar, ampliar a los viajes el propósito de `private-images`, que hoy solo habla de limpiar las fotos de recetas.
