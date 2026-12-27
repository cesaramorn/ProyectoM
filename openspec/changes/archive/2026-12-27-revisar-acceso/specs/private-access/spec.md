# Spec Delta

## MODIFIED Requirements

### Requirement: Volver a la página solicitada
La web SHALL abrir, tras iniciar sesión, la página interna que se había solicitado. Con la sesión ya
iniciada, MUST NOT mostrar el formulario de inicio de sesión.

#### Scenario: Con página solicitada
- **WHEN** alguien sin sesión abre recetas e inicia sesión correctamente
- **THEN** llega a recetas

#### Scenario: Sin página solicitada
- **WHEN** alguien abre directamente el inicio de sesión y entra
- **THEN** llega a la página de inicio

#### Scenario: Sesión ya iniciada
- **WHEN** alguien con sesión abre la página de inicio de sesión
- **THEN** llega a la página de inicio sin ver el formulario

## ADDED Requirements

### Requirement: Errores de inicio de sesión claros
La web SHALL explicar en español por qué no se ha podido iniciar sesión, sin revelar si el email tiene
cuenta.

#### Scenario: Datos incorrectos
- **WHEN** el email o la contraseña no son correctos
- **THEN** ve el mismo mensaje en los dos casos

#### Scenario: Campos sin rellenar
- **WHEN** alguien envía el formulario sin email o sin contraseña
- **THEN** ve qué falta y no se envía nada

#### Scenario: Sin conexión
- **WHEN** no se puede contactar con el servidor
- **THEN** ve que es un problema de conexión y no de sus datos

#### Scenario: Envío en curso
- **WHEN** el inicio de sesión está en curso
- **THEN** el botón lo indica y no permite enviarlo otra vez

### Requirement: Salir solo afecta al dispositivo actual
La opción «Salir» SHALL cerrar la sesión únicamente en el dispositivo donde se pulsa.

#### Scenario: Dos dispositivos
- **WHEN** alguien con sesión en el móvil y en el ordenador sale en el ordenador
- **THEN** la sesión del móvil sigue iniciada

#### Scenario: Fallo al salir
- **WHEN** no se puede cerrar la sesión
- **THEN** ve un error en español y la sesión sigue iniciada

### Requirement: El inicio indica si hay sesión
La página de inicio SHALL saludar a quien tiene la sesión iniciada y distinguirla visualmente de quien
no la tiene, sin abrir el menú por sí sola.

#### Scenario: Con sesión y nombre
- **WHEN** alguien con sesión y nombre guardado en su cuenta abre el inicio
- **THEN** ve un saludo con su nombre, el corazón en rojo suave y el menú cerrado

#### Scenario: Cuenta sin nombre
- **WHEN** la cuenta no tiene nombre guardado
- **THEN** ve un saludo sin nombre

#### Scenario: Sin sesión
- **WHEN** alguien sin sesión abre el inicio, o la cierra estando en él
- **THEN** no ve ningún saludo y el corazón es gris
