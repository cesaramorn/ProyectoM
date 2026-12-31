# ProyectoM

Web personal de César y Mónica: diccionario de palabras propias, recetas y viajes.
React 19 + Vite, Supabase (auth, base de datos y storage) y GitHub Pages. No hay backend propio.

## Idioma

Español: respuestas, commits, comentarios, documentación y textos de la interfaz.
Los identificadores siguen el patrón actual: componentes, funciones, archivos y clases CSS
en inglés; tablas y columnas de Supabase, y las variables que las reflejan, en español.

## Forma de trabajar

La siguiente tarea y lo que queda por hacer están en `docs/pendientes.md`: leerlo al empezar
una sesión sin una petición concreta y mantenerlo al día.

Ante cada cambio, decir en una línea qué vía conviene y por qué. Decide el desarrollador:

- **Directo**: arreglos pequeños, textos, estilos.
- **Modo Plan**: varios archivos o enfoque dudoso, sin comportamiento nuevo importante.
- **OpenSpec**: funcionalidades, cambios de datos, autenticación. No escribir código hasta
  que la propuesta esté aprobada.

Al terminar, justificar las decisiones importantes y qué alternativa se descartó.
Los cambios con lógica incluyen tests con Vitest, junto al archivo que prueban (`date.test.js`).
Proponer una regla, un hook o una skill solo si resuelve un problema que ya se ha repetido.

## Comandos (desde `frontend/`)

- `npm ci`: instalar dependencias
- `npm run dev`: servidor local en `/ProyectoM/`
- `npm run lint`, `npm test` y `npm run build`: comprobaciones obligatorias
- `npm run deploy`: compila y publica en GitHub Pages (producción)

Requiere `frontend/.env.development` (proyecto de pruebas, lo usa `npm run dev`) y
`frontend/.env.production` (datos reales, lo usan `build` y `deploy`), ignorados por git, con
`VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`. La build no falla si faltan, pero la app
no arranca. No crear `frontend/.env`: Vite lo cargaría en los dos entornos.

## Git y despliegue

- `develop`: rama de trabajo. Todo cambio se hace y se commitea aquí.
- `main`: producción. Solo recibe merges de `develop`, cuando el desarrollador haya probado y dado el visto bueno.
- Push, merge a `main` y deploy, solo cuando el desarrollador lo pida.
- Para publicar: comprobaciones correctas en `develop`, merge a `main`, push, `npm run deploy`,
  revisar la web y volver a `develop`.
- `npm run deploy` se detiene si la rama no es `main`, hay cambios sin commitear o faltan las
  variables de Supabase (`frontend/scripts/comprobar-deploy.js`). No saltarse esa comprobación.

## Verificar un cambio

1. Lint, tests y build sin errores.
2. Si afecta a la interfaz, probarlo en el navegador, en escritorio y por debajo de 768px.
3. Decir qué no se ha podido probar (p. ej. páginas que requieren iniciar sesión).

Las pruebas se hacen con `npm run dev`, contra el proyecto de desarrollo. `npm run preview` y la
web publicada usan los datos reales: no crear, editar ni borrar nada ahí para probar sin permiso.

## Arquitectura

- `src/features/<nombre>/`: cada funcionalidad con su página, componentes, CSS, utilidades,
  tests y consultas. Una funcionalidad no importa de otra, salvo de `auth`.
- Lo que usen dos o más va a `src/components/` (interfaz) o `src/utils/` (funciones). Ya hay ventana
  (`dialog/Dialog`), confirmación de borrado (`dialog/ConfirmDelete`), campos (`form/FormField`), botón de
  añadir, aviso de error de carga y traducción de errores (`supabaseErrors.js`); Recetas aún no los usa.
- Las consultas a Supabase van en el `*Api.js` de cada funcionalidad. Son los únicos que
  importan `supabaseClient`, junto con `AuthContext`. Lanzan el error y la página lo muestra.
- Rutas en `src/App.jsx`. Usar siempre `HashRouter`: GitHub Pages no admite `BrowserRouter`.
- Las páginas internas van dentro del layout `src/layouts/Principal.jsx`. Una página nueva
  necesita su ruta en `App.jsx` y su entrada en `src/data/navigation.js`.
- Las rutas privadas van dentro de `RequireAuth` (`App.jsx`), que sin sesión lleva al login y
  después devuelve a la página pedida. Es solo comodidad: los datos los protegen las políticas RLS.
- Recuperar contraseña: se pide en `/forgot-password` y el email vuelve a `/ProyectoM/#access_token=…`,
  que entra por la ruta `*` (no convertirla en una redirección: se perderían los datos del enlace).
  `AuthContext` marca la recuperación en `localStorage` y `RecoveryGate` solo deja ver
  `/reset-password` hasta guardar o cancelar. Al guardar se cierran todas las sesiones y se vuelve al
  login. La lógica está en `features/auth/recovery.js`.
- Los errores de acceso se traducen por su `code` en `features/auth/authErrors.js`. La longitud mínima
  de contraseña está en `features/auth/validation.js` y en el panel de Supabase; cambiarlas a la vez.
- El viaje abierto depende de la dirección (`/travel/:id`, la misma ruta que el álbum), para que «atrás» lo cierre.
- `/ProyectoM/` está fijado en `vite.config.js` y en `features/auth/authApi.js`; cambiarlos a la vez.

## Supabase

Hay dos proyectos y un servidor MCP para cada uno (`.mcp.json`): `supabase-dev`, con escritura, y
`supabase-prod`, de solo lectura. No leer filas reales si basta con el esquema.

El esquema está en `supabase/migrations/` y los datos inventados de desarrollo, en
`supabase/seed.sql` (nunca datos ni emails reales). Cada cambio de esquema, políticas o buckets
es una migración nueva; las ya aplicadas no se editan:

1. Aplicarla en desarrollo con `apply_migration` y guardar el mismo SQL en
   `<versión>_<nombre>.sql`, con la versión que devuelve `list_migrations`.
2. Probarla con `npm run dev`.
3. Con el visto bueno, el desarrollador la ejecuta en el editor SQL de producción.
4. Comprobar que los catálogos de los dos proyectos coinciden.

La migración inicial no se ejecuta en producción.

Solo ven y editan el contenido las cuentas de `privado.miembros`; tener sesión no basta. Las
políticas nuevas deben usar `(select privado.es_miembro())`, y las tablas nuevas nacen sin permisos
para la API: hay que dárselos en su migración. Para añadir una cuenta, el desarrollador ejecuta en
el editor SQL (el email no se guarda en git):

```sql
insert into privado.miembros (user_id) select id from auth.users where email = 'EMAIL';
```

Esa persona debe estar también en la organización de Supabase, con el mismo email: sin SMTP propio,
Supabase solo envía el email de recuperación a sus miembros. César y Mónica ya lo están y les funciona
(comprobado el 2026-12-27).

El saludo del inicio usa el nombre guardado en la cuenta (sin él, dice «Hola de nuevo»). Solo sirve
para saludar, no para permisos. Se ve al volver a iniciar sesión:

```sql
update auth.users
set raw_user_meta_data = coalesce(raw_user_meta_data, '{}') || '{"nombre": "NOMBRE"}'
where email = 'EMAIL';
```

Esto es lo que usa el código (`Cartas` y
`Planes` existen, pero la web no las usa):

| Tabla | Columnas |
|---|---|
| `Palabras` | `id`, `palabra` (única, sin distinguir mayúsculas), `definicion`, `autor` («César» o «Mónica») |
| `Viajes` | `id`, `nombre`, `fecha`, `descripcion`, `imagenes` (de 1 a 8; la primera es la portada) |
| `Recetas` | `id`, `titulo`, `descripcion`, `imagen`, `tiempo` (minutos), `ingredientes`, `preparacion`, `etiquetas` |

- `Viajes.fecha` es texto con formato "marzo de 2024", que la tabla comprueba; se ordena con
  `features/travel/date.js`. El máximo de fotos está en la tabla y en `features/travel/travels.js`;
  cambiarlos a la vez.
- `Viajes.imagen` ya no se usa. Se elimina con una migración después de publicar la web con varias fotos.
- `Recetas.etiquetas` se convierte con `parsePgArray` y `toPgArray` (`features/recipes/pgArray.js`);
  `ingredientes` y `preparacion` se envían como arrays normales.
- Las fotos están en los buckets privados `recetas` y `viajes`. `imagen` e `imagenes` guardan la URL
  pública, que ya no abre la foto pero identifica el archivo; para mostrarla se usa `imagenUrl`, un
  enlace temporal que se obtiene con `src/utils/storageImages.js`. No guardar nunca `imagenUrl`.
- Las fotos de viajes se reducen en el navegador antes de subirlas (`features/travel/resizeImage.js`).
- Tipos y tamaño permitidos: en los buckets y en `src/utils/imageFile.js`; cambiarlos a la vez.

## Convenciones

- Cada componente con su CSS al lado. Clases con el nombre del componente como prefijo
  (`recipe-card-title`) y modificadores con `--`. CSS plano, sin librerías de estilos.
- JSDoc en castellano con el estilo de Google en toda función con nombre: descripción en
  tercera persona, `@param {tipo} nombre Descripción` y `@return` si devuelve algo (en los
  componentes, solo las props). El lint exige la forma; el contenido debe explicar el porqué
  y las particularidades, no repetir el nombre. Actualizarlo en el mismo cambio que el código.
  Los callbacks anónimos no se documentan.
- Si algún día hay Python: docstrings de Google en castellano y `uv`.
- Un único breakpoint: `768px`. Títulos de página con la clase `.page-title` (`Principal.css`).
- Las páginas cargan los datos y los pasan por props; los demás componentes no los piden.
- En páginas nuevas, mostrar los errores al usuario en español, como en `Recipes.jsx`.
- Iconos de `react-icons`. No añadir dependencias sin consultarlo.
