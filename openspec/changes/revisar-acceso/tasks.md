# Tasks

## 1. Lógica de acceso

- [x] 1.1 Crear `recovery.js` (clasificar el hash y decidir qué mostrar); verificar con tests de enlace válido, con error, ruta normal y recuperación pendiente
- [x] 1.2 Crear `authErrors.js`; verificar con tests cada código conocido, el fallo de conexión y el mensaje general
- [x] 1.3 Crear la validación de email y de contraseña nueva (8 caracteres y coincidencia); verificar con tests
- [x] 1.4 Añadir a `authApi.js` el cierre de sesión con alcance y adaptar `AuthContext` y `useAuth` (marca en `localStorage`, enlace con error, `signOut` que lanza el error); verificar con tests de `authApi` y lint
- [x] 1.5 Sustituir `AuthEventHandler` por la barrera y añadir `/forgot-password` en `App.jsx`; verificar en el navegador que un enlace con error lleva a pedir otro
- [x] 1.6 Actualizar en `CLAUDE.md` el flujo de recuperación y verificar que coincide con el código

## 2. Páginas de acceso

- [x] 2.1 Definir las variables de color en `App.css` y crear `AuthCard` y `PasswordField`; verificar foco, etiquetas y contraste mínimo de 4,5:1
- [x] 2.2 Rehacer `Login.jsx` en español; verificar envío vacío, datos erróneos, sin conexión y redirección con sesión
- [x] 2.3 Crear `ForgotPassword.jsx`; verificar email no válido, respuesta neutra y aviso de enlace caducado
- [x] 2.4 Rehacer `ResetPassword.jsx` con guardar, cancelar, reintentar el cierre y enlace no válido; verificar que sin enlace no aparece el formulario

## 3. Menú e inicio

- [x] 3.1 Rehacer `Menu` y `MenuItem` sin paginación, con desplegable en móvil; verificar con ratón, teclado, Escape y pulsación fuera
- [x] 3.2 Mostrar el error de «Salir» en `Principal.jsx` y `Home.jsx`; verificar sin conexión
- [x] 3.3 Convertir la frase del inicio en botón, añadir la pista y esperar a conocer la sesión; verificar con teclado
- [x] 3.4 Respetar el movimiento reducido en nubes y pista; verificar emulando la preferencia
- [x] 3.5 Poner `lang="es"`, descripción y favicon en `index.html`, y quitar de `docs/pendientes.md` lo terminado; verificar en el navegador
- [x] 3.6 Mostrar en el inicio el saludo y el corazón en rojo con sesión, y documentar en `CLAUDE.md` cómo guardar el nombre; verificar con tests y en el navegador, con y sin sesión

## 4. Verificación

- [x] 4.1 Lint, tests, build y `npm audit` sin errores
- [x] 4.2 Recorrer en el navegador el inicio y las páginas de acceso, en escritorio y por debajo de 768px
- [ ] 4.3 Comprobar con sesión que Recetas, Viajes y Diccionario se ven bien bajo el menú nuevo
- [ ] 4.4 **Desarrollador:** revisar en los dos proyectos la URL de retorno, el email de recuperación en español y la longitud mínima de contraseña
- [ ] 4.5 **Desarrollador:** probar en desarrollo con un email real el cambio completo, cancelar, recargar, un enlace ya usado y «Salir» con dos dispositivos
- [ ] 4.6 **Desarrollador:** guardar el nombre de cada cuenta en los dos proyectos
