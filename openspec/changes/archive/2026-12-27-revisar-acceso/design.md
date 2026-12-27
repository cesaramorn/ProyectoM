# Design

## Context

Motivación en `proposal.md`. Condicionan el enfoque:

- El enlace del email vuelve a `/ProyectoM/#access_token=…&type=recovery`, o a `#error=…&error_code=…`
  si no es válido. `HashRouter` usa ese mismo hash como ruta, así que ambos caen en la ruta `*`.
- Supabase lee el hash de forma asíncrona, guarda una sesión normal, borra el hash y después emite
  `PASSWORD_RECOVERY`. Esa sesión no se distingue de las demás al recargar.
- El bucle actual: `isRecoverySession` nunca se desactiva y `useNavigate` cambia con cada ruta, por lo
  que el efecto de `AuthEventHandler` vuelve a redirigir.

## Goals / Non-Goals

**Goals:** que el estado de recuperación tenga un principio y un final claros, y que las decisiones
sean funciones puras con tests.

**Non-Goals:** protección en el servidor frente a quien tenga el enlace. Quien lo tiene ya puede
cambiar la contraseña; los datos los siguen protegiendo las políticas RLS.

## Decisions

**1. Leer el hash al cargar el módulo.** `recovery.js` clasifica el hash (`recovery`, `error` o `null`)
antes de que Supabase lo borre. No se navega hasta que termina `getSession()`, porque cambiar antes la
ruta podría perder los tokens. *Descartado:* usar solo `PASSWORD_RECOVERY`, que llega tarde (se ve un
instante el inicio) y no avisa de los enlaces con error.

**2. Marca de recuperación en `localStorage`.** Es donde Supabase guarda la sesión, así que ambas se
comparten entre pestañas y sobreviven a una recarga. Se borra con `SIGNED_OUT` o si no hay sesión.
*Descartado:* `sessionStorage`, porque otra pestaña entraría con la sesión del enlace.

**3. Barrera declarativa en `App.jsx`.** Un componente envuelve las rutas y decide según el estado:
esperar, `/reset-password`, `/forgot-password` o la ruta pedida. *Descartado:* conservar el efecto y
desactivar la marca antes de navegar; depende del orden en que se actualice el estado.

**4. Cerrar todas las sesiones tras el cambio.** Si alguien conocía la contraseña anterior, queda
fuera, y volver al login confirma que la nueva funciona. `ResetPassword` recuerda que ya la guardó,
para que perder la sesión no se interprete como un enlace no válido y para reintentar solo el cierre.
*Descartado:* entrar directamente en la web; es más rápido, pero no es lo pedido.

**5. `/forgot-password` como ruta propia.** Permite usar el botón Atrás y llegar desde un enlace
caducado. *Descartado:* el interruptor actual dentro de `Login.jsx`.

**6. Errores por `error.code`.** `authErrors.js` traduce los códigos conocidos y da un mensaje general
al resto. *Descartado:* comparar el texto en inglés, que puede cambiar.

**7. «Salir» con alcance `local`.** Supabase usa `global` por defecto y cerraría también el móvil.

**8. Menú sin paginación.** `Menu` conserva sus props y el alto de 60px y 52px, para no tocar las
páginas internas. `NavLink` marca la página actual. Oculto usa `visibility: hidden`, que lo saca del
tabulador. *Descartado:* barra inferior en móvil, que obligaría a cambiar esas páginas.

**9. Piezas de acceso propias.** `AuthCard` y `PasswordField` viven en `features/auth/`, porque solo
las usa esa funcionalidad. Los colores pasan a variables en `App.css`; las subpáginas no se migran.

**10. Nombre en los metadatos de la cuenta.** Llega con la sesión, sin otra consulta, y no se escribe en
el código. Su dueño puede cambiarlo, así que solo sirve para saludar. *Descartado:* una columna en
`privado.miembros`, que exigiría una migración y dar acceso de lectura a esa tabla.

## Risks / Trade-offs

- [La URL de retorno no está permitida en Supabase] → el desarrollador la revisa en los dos proyectos
  antes de probar con un email real.
- [El mínimo del servidor es mayor que 8] → el error `weak_password` se traduce igualmente.
- [Sin conexión al abrir el enlace, no se crea sesión] → se trata como enlace no válido y el texto
  sugiere también revisar la conexión.
- [El menú nuevo afecta a las páginas internas] → se comprueban las tres en escritorio y en móvil.

## Migration Plan

Solo cambia la web: se publica con el proceso habitual y se revierte volviendo al commit anterior. Las
sesiones abiertas siguen valiendo.
