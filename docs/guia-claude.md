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

## Ejemplo real: OpenSpec para proteger la web

OpenSpec consiste en ponerse de acuerdo por escrito antes de programar. Como los planos de una
reforma: es más fácil mover una pared en el papel que cuando ya está construida.

Se usó aquí porque el cambio tocaba datos personales y un error podía dejaros sin acceso.

### Qué se ha conseguido

| Antes | Ahora |
|---|---|
| Para ver el contenido basta con tener una cuenta | Además, la cuenta tiene que estar en una lista: la vuestra |
| Quien tenga el enlace de una foto puede verla | Los enlaces caducan y solo se dan a quien está en la lista |
| Se puede subir cualquier tipo de archivo | Solo imágenes de hasta 8 MB |
| Las fotos de recetas que se cambian se quedan guardadas | Se borran al dejar de usarse |
| Las páginas internas se abren vacías sin sesión | Llevan al login y luego a la página que querías ver |

### Qué hay en cada documento

Están en `openspec/changes/archive/2026-12-27-limitar-acceso-privado/`:

| Documento | Pregunta que responde | Qué mirar al revisarlo |
|---|---|---|
| `proposal.md` | ¿Qué se cambia y por qué? | Si falta o sobra algo |
| `specs/` | ¿Cómo debe comportarse la web? | Si cada situación acaba como esperas |
| `design.md` | ¿Cómo se va a hacer? | Las decisiones y sus riesgos |
| `tasks.md` | ¿En qué pasos? | Qué te toca hacer a ti |

Si tienes poco tiempo, lee `proposal.md` y las situaciones de `specs/`.

### Cómo se hizo sin cortar la web

1. Se preparó la lista, sin quitar nada todavía.
2. Se apuntaron vuestras dos cuentas.
3. Se publicó la web nueva, que ya sabía pedir enlaces temporales.
4. Se cerró el acceso a todo lo demás.

Es como cambiar una cerradura: primero se reparten las llaves nuevas y después se quita la antigua.
Todo se hizo antes en desarrollo, con datos inventados.

### Pasos que se siguieron

- [x] Revisar los permisos y copiar la estructura de la base de datos a desarrollo.
- [x] Escribir la propuesta.
- [x] Tu aprobación, y el registro de cuentas nuevas cerrado.
- [x] Programarlo en desarrollo (`/openspec-apply-change`).
- [x] Probarlo tú y dar el visto bueno.
- [x] Pasarlo a producción, en el orden de arriba.
- [x] Archivar la propuesta (`/openspec-archive-change`): lo acordado queda en `openspec/specs/`.

**Lo aprendido:** después de ejecutar algo en producción, comprueba el resultado con una consulta,
no solo mirando la web. La primera vez que se cerró el acceso, la web se veía bien, pero la migración
no había llegado a ejecutarse.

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
