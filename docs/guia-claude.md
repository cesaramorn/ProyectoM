# Guía para trabajar con Claude

Para el desarrollador. Las reglas que sigue Claude están en `CLAUDE.md`.

## Qué herramienta para qué

| Herramienta | Para qué sirve | En este proyecto |
|---|---|---|
| `CLAUDE.md` | Lo que Claude debe saber siempre | Reglas, arquitectura y trampas |
| Permisos | Qué hace sin preguntar, preguntando o nunca | `.claude/settings.json` |
| Modo Plan | Acordar el enfoque antes de tocar nada | Cambios medianos |
| OpenSpec | Acordar por escrito el comportamiento y conservarlo | Funcionalidades y datos |
| Skills | Instrucciones que se cargan solo al usarlas | Las de OpenSpec |
| MCP de Supabase | Consultar y cambiar la base de datos | Escritura en desarrollo, solo lectura en producción |
| Hooks | Lo que debe ocurrir siempre, sin depender de la memoria de Claude | Ninguno todavía |

## Cuándo añadir algo más

- **Regla en `CLAUDE.md`**: has corregido lo mismo dos veces.
- **Hook**: la regla ya está escrita y aun así se incumple.
- **Skill propia**: repites las mismas instrucciones tres o más veces.

## Ciclo de un cambio

1. Empieza con el contexto limpio (`/clear`).
2. Describe el cambio. Claude propone la vía: directo, Modo Plan u OpenSpec.
3. Revisa el plan o la propuesta. Aquí corregir es barato; con el código escrito, no.
4. Claude implementa y comprueba. Pídele pruebas, no un "funciona".
5. Pruébalo tú en el navegador y revisa el diff.
6. Commit en `develop`. A producción, cuando tú lo digas.

Con OpenSpec, los pasos 2 a 6 son:

`/openspec-explore` (opcional, para pensar) → `/openspec-propose` → tu aprobación →
`/openspec-apply-change` → probar → `/openspec-archive-change`

Cada cambio vive en `openspec/changes/`. Al archivarlo, lo acordado pasa a `openspec/specs/`.

## Cambios en la base de datos

Claude escribe la migración en `supabase/migrations/` y la aplica en desarrollo. Tú la pruebas con
`npm run dev` y, si te convence, la ejecutas en el editor SQL del proyecto de producción. Después,
pídele que compruebe que los dos proyectos coinciden.

## Una buena petición

Di el objetivo, los límites y cómo se comprueba:

> En Recetas, quiero filtrar por tiempo máximo. No toques el formulario ni añadas
> dependencias. Estará bien si con "30" solo salen recetas de 30 minutos o menos.

Si no tienes claro el enfoque, dilo y pide opciones. Si dudas de una decisión, pregunta por qué.

## Cuidar el contexto

- `/clear` entre tareas distintas: lo anterior estorba más de lo que ayuda.
- `/context`: ver qué ocupa espacio.
- `/rewind`: volver a un punto anterior de la conversación y de los archivos.
- Si has corregido dos veces lo mismo, empieza de nuevo con una petición mejor.
- Lo que deba recordarse va en un archivo, no en la conversación.
