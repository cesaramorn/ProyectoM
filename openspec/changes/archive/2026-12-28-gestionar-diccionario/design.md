# Design

## Context

Motivación en `proposal.md`. Condicionan el enfoque:

- `Palabras` solo tiene permiso y política de lectura; `autor` y `definicion` admiten nulos.
- En producción hay 6 palabras, todas con autor («Cesar» o «Monica», sin tilde) y definición. En
  desarrollo hay una sin autor.
- La web publicada compara el autor sin tildes, así que sigue funcionando con los valores corregidos.
- `.app-container` tiene `overflow: hidden`, que impide usar `position: sticky`, y el menú fijo ocupa 60px
  (52px en móvil).
- `HashRouter` usa el hash como ruta: un enlace `#C` cambiaría de página.

## Goals / Non-Goals

**Goals:** que agrupar, buscar y validar sean funciones puras con tests, y que la base de datos garantice
los autores válidos.

**Non-Goals:** paginación o búsqueda en el servidor; cambios en tiempo real; un modal o un traductor de
errores comunes a toda la web **en este cambio** (ver la decisión 11).

## Decisions

**1. Autor como texto con `not null` y `check`.** La migración corrige «Cesar» y «Monica», y después añade
las restricciones; si hubiera otro valor, falla sin cambiar nada. *Descartado:* relacionarlo con la cuenta,
que exigiría exponer datos de los miembros para algo que solo es una atribución; y corregirlo solo al
mostrarlo, que mantendría dos formas de escribir lo mismo.

**2. Políticas por miembro, no por autor.** Son iguales a las de `Recetas`, con
`(select privado.es_miembro())` y permiso de `insert`, `update` y `delete` para `authenticated`.

**3. Lógica en `words.js`.** Normalizar el texto, obtener la inicial, agrupar, filtrar y validar. La Ñ se
separa antes de quitar las tildes, porque al descomponerla se convierte en N. El orden usa
`localeCompare` con `"es"`.

**4. Índice con botones y `scrollIntoView`.** Con `scroll-margin-top` para el menú y sin animación si se
pide movimiento reducido. No queda fijo al desplazarse. *Descartado:* enlaces con ancla, por
`HashRouter`; y quitar el `overflow` del contenedor para fijarlo, que afectaría a toda la web.

**5. `<dialog>` nativo para el formulario y la confirmación.** `showModal()` ya resuelve el foco, Escape y
el fondo. Un `WordDialog` propio lo envuelve, y no se cierra al pulsar fuera ni mientras se guarda.
*Descartado:* copiar el modal de `RecipeForm`, sin gestión del foco y que pierde lo escrito al pulsar fuera;
y `window.confirm`, que no permite mostrar el progreso ni el error. Ver la
decisión 11.

**6. Detectar la edición sin efecto.** Supabase no da error al actualizar una fila que no existe, así que
se pide el `id` de vuelta y, si no llega, se lanza un error propio. Borrar una palabra ya borrada se da por
bueno: el resultado es el buscado.

**7. Recargar tras cada cambio.** Es lo que hace Recetas y trae también los cambios del otro. Si falla solo
la recarga, se avisa de eso y no de que falló el guardado. *Descartado:* actualizar la lista en local, que
con tan pocas palabras no aporta nada.

**8. Errores por `code` en `wordErrors.js`.** Conexión, sesión caducada, falta de permiso y un mensaje
general. Ver la decisión 11.

**9. Diseño.** Hoja translúcida centrada, con los colores de `App.css`. Títulos y palabras en Cormorant
Garamond, definiciones en Manrope y autor en cursiva, que hay que añadir a la carga de fuentes. Cada autor
tiene un color vivo para la marca y otro oscuro para el texto, con contraste mínimo de 4,5:1. Los botones de
cada palabra son siempre visibles, atenuados en escritorio, con 44px de zona táctil en móvil.

**10. Componentes.** `Dictionary` carga y guarda; `WordToolbar` contiene búsqueda y filtro;
`AlphabetIndex`, el índice; `WordEntry` sustituye a `WordCard`; `WordForm` y `DeleteWord` usan
`WordDialog`.

**11. Ventana y errores, comunes más adelante.** `WordDialog` y `wordErrors.js` se quedan en
`features/dictionary` porque hoy solo los usa el Diccionario. **Cuando se revisen Recetas y Viajes hay que
moverlos a `src/components/` y `src/utils/`, no copiarlos.** Se anota en `docs/pendientes.md` y en el JSDoc
de los dos archivos. *Descartado:* hacerlos comunes ya, sin conocer lo que necesitan las otras páginas.

**12. Repetidas: aviso en la web e índice único en la base de datos.** El formulario compara con las
palabras cargadas y responde al momento; el índice sobre `lower(btrim(palabra))` cubre las añadidas desde
otro dispositivo (error `23505`). En producción no hay repetidas. *Descartado:* ignorar las tildes, porque
«papa» y «papá» son palabras distintas; y permitir guardar tras un aviso, porque otra acepción cabe en la
misma definición.

## Risks / Trade-offs

- [Con 6 palabras, casi todo el índice sale atenuado] → es parte del aspecto de diccionario y mejora según
  crece; en móvil se reparte en varias filas compactas.
- [Los dos editan a la vez la misma palabra] → prevalece el último guardado; es aceptable para dos personas.
- [Se publica la web antes que la migración] → se podría leer, pero no guardar. El plan fija el orden.

## Migration Plan

1. Aplicar y probar la migración en desarrollo, asignando antes un autor a la palabra que no lo tiene.
2. Con el visto bueno, el desarrollador la ejecuta en producción. La web publicada sigue funcionando.
3. Comprobar que los catálogos coinciden y publicar la web.

Para volver atrás basta con publicar la versión anterior: las restricciones y permisos nuevos no le afectan.
