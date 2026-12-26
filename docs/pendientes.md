# Pendientes

Lo próximo que hay que hacer, en orden. Al terminar algo, se borra de aquí: el historial está en git.

## Siguiente tarea: base de datos

**Objetivo:** tener el esquema en git, un entorno de pruebas separado de los datos reales y
acceso de Claude a Supabase mediante MCP (un conector que le da herramientas para usar un
servicio externo).

**Decidido:**

- Dos proyectos de Supabase: el actual queda como producción y se crea uno de desarrollo con
  datos inventados.
- MCP con lectura y escritura en ambos. En producción, cada SQL o migración pide confirmación.
- Sin la CLI de Supabase: extraer el esquema con ella requiere Docker.

### 1. Pasos del desarrollador

1. Crear en Supabase el proyecto `proyectom-dev`, en la misma región que el actual. Comprobar
   antes que el plan lo admite sin coste; los proyectos gratuitos pueden pausarse por inactividad.
2. Renombrar `frontend/.env` a `.env.production` y crear `.env.development` con la URL y la
   clave *publishable* del proyecto nuevo. Vite elige el archivo según el comando: si falta el
   de desarrollo, la app falla en lugar de usar los datos reales.
3. Dar a Claude las dos referencias de proyecto (el `xxxx` de `https://xxxx.supabase.co`).
   Nunca las claves.

### 2. Conectar el MCP

- `.mcp.json` en la raíz con `supabase-dev` y `supabase-prod`, cada uno limitado a su proyecto:
  `https://mcp.supabase.com/mcp?project_ref=...` (con `&read_only=true` sería de solo lectura).
- En `.claude/settings.json`, las escrituras de producción siempre en `ask`.
- Autorizar los dos con `/mcp` en una sesión nueva. Se entra con la cuenta, sin claves.
- Reglas para `CLAUDE.md`: probar antes en desarrollo, enseñar el SQL y su efecto antes de
  tocar producción, y no leer filas reales si basta con el esquema.

### 3. Esquema en git

- `supabase/migrations/`: migración inicial con tablas, políticas y bucket, reconstruida desde
  producción solo con lecturas. No se ejecuta en producción, donde ya existe.
- `supabase/seed.sql`: datos inventados. Nunca datos ni emails reales.
- Aplicar ambas en desarrollo y crear allí un usuario de prueba.
- Desde entonces, cada cambio es una migración: desarrollo, prueba y, con visto bueno, producción.
- Comprobar que las tablas, columnas y políticas de los dos proyectos coinciden.

### 4. Revisar permisos de acceso

Repasar los avisos de Supabase y las políticas de tablas y almacenamiento, y dar un informe al
desarrollador. Las correcciones van con OpenSpec, junto con la protección de rutas.

Actualizar también `README.md` (los dos archivos de entorno) y `docs/guia-claude.md`.

## Después

- Proteger las rutas internas cuando no hay sesión (OpenSpec).
- Actualizar `react-router`: `npm audit` avisa de la versión actual.
- Borrar la imagen antigua al cambiar la foto de una receta o eliminarla.
- Etiquetas de recetas con comillas o llaves: `toPgArray` no las escapa.
- Textos del login en español y `lang="es"` en `index.html`.
- Probar con sesión iniciada y datos reales que se crean, editan y borran recetas.
