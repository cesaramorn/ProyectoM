# ProyectoM
Esto solo es una página que dice que te quiero.


## Puesta en marcha

Requiere Node.js 24.15 o superior. Todos los comandos se ejecutan desde `frontend/`.

1. Instala las dependencias: `npm ci`.
2. Crea `frontend/.env.development` (proyecto de pruebas, para `npm run dev`) y
   `frontend/.env.production` (datos reales, para compilar y publicar), cada uno con:

   ```
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

   Los valores están en el panel de Supabase, en **Connect** o en **Settings → API Keys**.
   Estas variables quedan visibles en la web publicada: usa solo la clave *publishable*,
   nunca una clave secreta (`sb_secret_...` o `service_role`).
3. Arranca la aplicación: `npm run dev`. Si cambias `.env.development`, reiníciala.

La forma de trabajar está en [docs/guia-claude.md](docs/guia-claude.md).
