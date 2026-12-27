# Pendientes

Lo próximo que hay que hacer, en orden. Al terminar algo, se borra de aquí: el historial está en git.

## Siguiente tarea: base de datos

**Objetivo:** tener el esquema en git, un entorno de pruebas separado de los datos reales y
acceso de Claude a Supabase mediante MCP (un conector que le da herramientas para usar un
servicio externo).

**Decidido:**

- Dos proyectos de Supabase: el actual queda como producción y se crea uno de desarrollo con
  datos inventados.
- MCP con escritura en desarrollo y de solo lectura en producción: un error o un texto malicioso
  no puede tocar los datos reales. Las migraciones de producción las ejecuta el desarrollador en
  el editor SQL de Supabase.
- Sin la CLI de Supabase: extraer el esquema con ella requiere Docker.

**Hecho:** los dos proyectos, los dos archivos de entorno, `.mcp.json` y los permisos.

### 1. Terminar de conectar el MCP

- El desarrollador autoriza `supabase-dev` y `supabase-prod` con `/mcp` en una sesión nueva.
- Claude comprueba que cada servidor apunta a su proyecto (`.mcp.json`) y que producción es de solo
  lectura consultando `current_user` y `transaction_read_only`, sin intentar escribir.
- Si los dos servidores chocan al estar conectados a la vez, dejar solo el que haga falta.

### 2. Esquema en git

- `supabase/migrations/`: migración inicial con tablas, políticas y bucket, reconstruida desde
  producción leyendo solo catálogos, no filas, y fiel a ella aunque tenga defectos. No se ejecuta
  en producción, donde ya existe.
- `supabase/seed.sql`: datos inventados. Nunca datos ni emails reales.
- Aplicar ambas en desarrollo y crear allí un usuario de prueba.
- Desde entonces, cada cambio es una migración: desarrollo, prueba y, con visto bueno, producción.
- Comprobar que las tablas, columnas y políticas de los dos proyectos coinciden.

### 3. Revisar permisos de acceso

Repasar los avisos de Supabase y las políticas de tablas y almacenamiento, y dar un informe al
desarrollador. Las correcciones van con OpenSpec, junto con la protección de rutas.

No guardar en git detalles de fallos sin resolver. Al terminar, actualizar `CLAUDE.md` (esquema
versionado y flujo de migraciones), `openspec/config.yaml` y `docs/guia-claude.md`.

## Después

- Proteger las rutas internas cuando no hay sesión (OpenSpec).
- Actualizar `react-router`: `npm audit` avisa de la versión actual.
- Borrar la imagen antigua al cambiar la foto de una receta o eliminarla.
- Etiquetas de recetas con comillas o llaves: `toPgArray` no las escapa.
- Textos del login en español y `lang="es"` en `index.html`.
- Probar con sesión iniciada y datos reales que se crean, editan y borran recetas.
