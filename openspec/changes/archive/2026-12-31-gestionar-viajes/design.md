# Design

## Context

Motivación en `proposal.md`. Condicionan el enfoque:

- `Viajes` solo tiene permiso y política de lectura, y el bucket `viajes`, solo de lectura para miembros.
- En producción hay 9 viajes, todos con nombre, descripción, fecha «mes de año» y una foto en el bucket. Las
  fotos ocupan 13 MB en total.
- La web publicada lee `imagen` y debe seguir funcionando entre la migración y la publicación.
- Una funcionalidad no puede importar de otra: usar aquí la ventana y los errores del Diccionario obliga a
  moverlos, como ya preveía `docs/pendientes.md`.
- Storage no admite tildes en los nombres de archivo.

## Goals / Non-Goals

**Goals:** que un viaje y la lista de sus fotos se guarden en una sola operación; que ningún fallo deje un
viaje con fotos rotas; que ordenar, validar y calcular tamaños sean funciones puras con tests.

**Non-Goals:** pasar Recetas a las piezas comunes; miniaturas aparte para el álbum; paginación.

## Decisions

**1. Fotos en una columna `imagenes text[]`.** El orden del array es el de las fotos y la primera es la
portada. Un `check` exige de 1 a 8, sin nulos ni vacíos. Guarda URLs públicas, igual que `imagen`, para
reutilizar `storageImages.js`. *Descartado:* una tabla de fotos, que obligaría a guardar en varias
operaciones y solo compensa si cada foto tuviera datos propios.

**2. Dos migraciones.** La primera crea y rellena `imagenes`, y conserva `imagen` para la web publicada. La
segunda elimina `imagen` después de publicar. *Descartado:* mantener las dos columnas sincronizadas, que
dejaría dos fuentes para el mismo dato.

**3. `fecha` sigue siendo texto.** El formulario pide mes y año por separado y compone «marzo de 2024»; un
`check` impide otros formatos. *Descartado:* pasar a `date`, que exigiría inventar un día y convertir los datos.

**4. Reducción en el navegador.** `createImageBitmap` y `canvas`: lado mayor de 1600 px y JPEG con calidad
0,82, que aplica la orientación y descarta los metadatos. Se reducen al elegirlas, para avisar en el
momento de las que no se pueden leer, y de una en una, porque varias fotos de
móvil a la vez pueden agotar su memoria. Las zonas transparentes quedan blancas y un GIF pierde la animación.
*Descartado:* WebP, que Safari no sabe generar; y las transformaciones de Supabase, que son de pago.

**5. Orden del guardado.** Subir las nuevas, ya reducidas y con nombre aleatorio, guardar la fila y borrar los
archivos de las fotos quitadas. Si falla la subida o Supabase rechaza la fila, se borran las recién subidas.
Con el código de error vacío (sin respuesta) no se borran: la fila puede haberse guardado, y es preferible un
archivo sin uso a una foto rota. Una edición sin efecto se detecta pidiendo el `id`, como en el Diccionario.

**6. Viaje abierto en `/travel/:id?`.** Es la misma ruta y el mismo componente, así que el álbum no se recarga
ni pierde su posición. Al cerrar se retrocede si se venía del álbum y, si no, se sustituye la dirección.
*Descartado:* solo estado, porque en el móvil «atrás» sacaría de la página.

**7. Fotos con `scroll-snap`.** El navegador resuelve el deslizamiento; los botones y las flechas del teclado
desplazan la tira. Sin animación si se pide movimiento reducido. Las fotos usan `object-fit: contain` sobre
fondo oscuro. *Descartado:* una librería de carrusel.

**8. Formulario y confirmación encima del viaje.** Los `<dialog>` se apilan: Escape cierra solo el de arriba y
el foco vuelve al botón que lo abrió.

**9. Piezas comunes, movidas y no copiadas.** `WordDialog` pasa a `components/Dialog`, con variante ancha, y
arrastra los estilos de botones y campos; `DeleteWord`, a `components/ConfirmDelete`; el aviso con
«Reintentar» y el botón principal, a `components/`; los códigos comunes de `wordErrors.js`, a
`utils/supabaseErrors.js`, y cada funcionalidad añade los suyos; `imageFile.js`, a `utils/`, con el tamaño
máximo como parámetro. De `addImageUrls` se extrae la firma de una lista de URLs. Recetas solo cambia sus
importaciones.

**10. Ordenar con botones.** Funcionan con teclado y en móvil. *Descartado:* arrastrar, que necesitaría una
librería o una alternativa accesible igualmente.

**11. Solo se cargan las portadas.** El enlace de todas las fotos se pide a la vez, pero cada imagen se
descarga al abrir el viaje y acercarse a ella (`loading="lazy"`). Al recargar tras un cambio se conservan los
enlaces de las fotos que ya se mostraban: con uno nuevo, el navegador las descargaría todas otra vez.

## Risks / Trade-offs

- [Los dos editan a la vez el mismo viaje] → prevalece el último guardado; si uno quitó una foto que el otro
  conserva, esa foto se mostrará como no disponible. Aceptable para dos personas.
- [Reintentar tras perder la conexión puede duplicar un viaje] → es poco probable y se ve y se borra
  fácilmente.
- [Mover piezas rompe el Diccionario o Recetas] → se hace primero, sin mezclar cambios, y se repasan las dos.
- [Las 9 fotos actuales pesan más que las nuevas] → son pocas; se pueden sustituir desde el formulario.

## Migration Plan

1. Aplicar y probar `gestionar_viajes` en desarrollo.
2. Con el visto bueno, el desarrollador la ejecuta en producción. La web publicada sigue funcionando.
3. Publicar la web y comprobarla.
4. Aplicar `quitar_imagen_viajes` en desarrollo y, por el desarrollador, en producción. Comprobar que los
   catálogos coinciden.

Hasta el paso 4 se puede volver a la versión anterior, que mostraría sin foto los viajes creados después.
Tras él, volver atrás exigiría recrear `imagen` a partir de la primera foto.
