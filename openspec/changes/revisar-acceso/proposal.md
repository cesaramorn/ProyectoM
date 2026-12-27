# Proposal

## Why

Tras restablecer la contraseña, la web no vuelve al login y deja la sesión iniciada. Al revisarlo han
aparecido más fallos en la entrada a la web: enlaces caducados sin explicación, mensajes en inglés,
«Salir» escondido y controles que no funcionan con teclado.

## What Changes

> **No cambian el esquema, las políticas RLS ni los buckets.** El desarrollador revisa ajustes de
> autenticación en el panel de los dos proyectos.

- **Restablecer contraseña:** al guardarla se cierran todas las sesiones y se vuelve al login con un
  aviso. Hasta entonces, el enlace del email no da acceso al resto de la web. Se puede cancelar.
- **Enlaces no válidos:** se explica el problema y se ofrece pedir otro.
- **Contraseña olvidada:** página propia, que no revela si un email tiene cuenta.
- **Contraseña nueva:** mínimo de 8 caracteres en lugar de 6. Las actuales siguen valiendo.
- **Login:** en español, con validación, estado de carga y sin formulario si ya hay sesión.
- **Salir:** cierra la sesión solo en ese dispositivo y avisa si falla.
- **Menú:** todas las opciones a la vista en escritorio y desplegable en móvil. Indica la página actual.
- **Inicio:** la frase sigue abriendo el menú, con una pista discreta y uso con teclado.
- **Sesión visible en el inicio:** con ella iniciada, un saludo con el nombre y el corazón en rojo.
- **Diseño:** tarjeta de acceso renovada con los mismos colores, letra y nubes.

**Fuera del cambio:** contenido de Recetas, Viajes y Diccionario (solo verán el menú nuevo), registro,
cambio de contraseña con la sesión iniciada y etiquetas de recetas con comillas.

## Capabilities

### New Capabilities

- `password-recovery`: pedir el enlace, elegir la contraseña nueva y volver al login.
- `navigation-menu`: qué muestra el menú, cómo se abre y cómo se usa en móvil y con teclado.

### Modified Capabilities

- `private-access`: login con sesión ya iniciada, errores de acceso y alcance de «Salir».

## Impact

- **Código:** `App.jsx`, `App.css`, `features/auth`, `features/home`, `components/menu`,
  `components/BackgroundClouds.css`, `layouts/Principal.jsx` e `index.html`.
- **Supabase:** URL de retorno, email de recuperación y longitud mínima de contraseña, en el panel.
- **Datos:** el desarrollador añade el nombre a los metadatos de cada cuenta; no cambia ninguna tabla. **Dependencias:** ninguna nueva.
