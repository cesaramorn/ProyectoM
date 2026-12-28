# Tasks

## 1. Base de datos (desarrollo)

- [x] 1.1 Dar autor a la palabra de `seed.sql` que no lo tiene y a su fila en desarrollo; verificar que no quedan autores nulos
- [x] 1.2 Crear y aplicar en desarrollo la migración (corregir autores, `not null`, `check`, índice único, permisos y políticas) y guardarla en `supabase/migrations/`; verificar que coincide con `list_migrations`
- [x] 1.3 Verificar con SQL en desarrollo, deshaciendo los cambios, que un miembro crea, edita y elimina, que otra cuenta no puede y que se rechazan un autor distinto y una palabra repetida
- [x] 1.4 Actualizar en `CLAUDE.md` los autores admitidos en `Palabras`; verificar que coincide con el esquema

## 2. Lógica

- [x] 2.1 Crear `words.js` con la agrupación por letra; verificar con tests de tildes, Ñ, mayúsculas, signos y orden
- [x] 2.2 Añadir la búsqueda y el filtro por autor; verificar con tests por separado, combinados y sin resultados
- [x] 2.3 Añadir la validación del formulario; verificar con tests de campos vacíos, solo espacios, autor no válido y palabra repetida (mayúsculas, espacios, tildes y edición de la misma)
- [x] 2.4 Añadir a `wordsApi.js` guardar y borrar; verificar con tests de alta, edición, fila inexistente y error de Supabase
- [x] 2.5 Crear `wordErrors.js`; verificar con tests cada error conocido, el fallo de conexión y el mensaje general

## 3. Consulta

- [x] 3.1 Crear `WordEntry` en lugar de `WordCard`, con los colores de autor y la cursiva en `index.html`; verificar contraste mínimo de 4,5:1
- [x] 3.2 Rehacer `Dictionary` como hoja agrupada por letra, con carga, error con reintento y diccionario vacío; verificar cada estado en el navegador
- [x] 3.3 Crear `AlphabetIndex`; verificar que salta a la letra sin que la tape el menú y que las letras vacías no se activan
- [x] 3.4 Crear `WordToolbar` con búsqueda y filtro; verificar el aviso sin resultados y que se pueden quitar los criterios

## 4. Gestión

- [x] 4.1 Crear `WordDialog` sobre `<dialog>`; verificar foco, Escape y que no se cierra al pulsar fuera
- [x] 4.2 Crear `WordForm` y conectarlo para añadir y editar; verificar validación, doble pulsación y que un fallo conserva lo escrito
- [x] 4.3 Crear `DeleteWord` y conectarlo; verificar confirmar, cancelar y fallo de conexión
- [x] 4.4 Actualizar `docs/pendientes.md`: quitar lo que ya no aplica al Diccionario y destacar que `WordDialog` y `wordErrors.js` se hacen comunes al revisar Recetas y Viajes; verificar que también lo dice el JSDoc de los dos archivos

## 5. Verificación

- [x] 5.1 Lint, tests y build sin errores
- [x] 5.2 Recorrer en el navegador, en escritorio y por debajo de 768px, consulta, búsqueda, alta, edición y borrado, también con teclado
- [x] 5.3 **Desarrollador:** probar el cambio en desarrollo con sesión iniciada y dar el visto bueno
- [ ] 5.4 **Desarrollador:** ejecutar la migración en el editor SQL de producción, antes de publicar la web
- [ ] 5.5 Comprobar que los catálogos de los dos proyectos coinciden
