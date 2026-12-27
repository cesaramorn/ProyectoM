# password-recovery Specification

## Purpose

Permite a quien ha olvidado su contraseña elegir otra desde un enlace enviado a su email, sin que ese
enlace sirva para entrar en la web de ninguna otra forma.

## Requirements

### Requirement: Pedir el enlace de recuperación
La web SHALL permitir pedir un enlace de recuperación indicando un email. La respuesta MUST NOT
revelar si ese email tiene cuenta.

#### Scenario: Email enviado
- **WHEN** alguien pide el enlace con un email bien escrito, tenga cuenta o no
- **THEN** ve que, si existe una cuenta con ese email, recibirá un enlace

#### Scenario: Email vacío o mal escrito
- **WHEN** alguien envía el formulario sin un email válido
- **THEN** ve un error en español y no se envía nada

#### Scenario: Demasiadas peticiones
- **WHEN** se supera el límite de envíos
- **THEN** ve un mensaje en español que le pide esperar

### Requirement: El enlace solo sirve para cambiar la contraseña
La web SHALL mostrar únicamente el formulario de contraseña nueva desde que se abre un enlace válido
hasta que se guarda o se cancela.

#### Scenario: Ir a otra página
- **WHEN** alguien abre un enlace válido y después intenta ir al inicio o a una página interna
- **THEN** sigue viendo el formulario de contraseña nueva

#### Scenario: Recargar o abrir otra pestaña
- **WHEN** alguien abre un enlace válido y recarga, o abre la web en otra pestaña
- **THEN** sigue viendo el formulario de contraseña nueva

#### Scenario: Cancelar
- **WHEN** alguien cancela el cambio
- **THEN** se cierra la sesión de ese dispositivo, la contraseña no cambia y llega al login

### Requirement: Guardar la contraseña nueva
La web SHALL exigir una contraseña de al menos 8 caracteres escrita igual dos veces. Al guardarla
MUST cerrar la sesión en todos los dispositivos y llevar al login con un aviso.

#### Scenario: Cambio correcto
- **WHEN** alguien guarda una contraseña válida
- **THEN** llega al login, sin sesión iniciada, con el aviso de que ya puede entrar con la nueva

#### Scenario: Contraseña no válida
- **WHEN** la contraseña es corta, no coincide o Supabase la rechaza
- **THEN** ve el motivo en español y permanece en el formulario

#### Scenario: Falla el cierre de sesión
- **WHEN** la contraseña se guarda pero no se pueden cerrar las sesiones
- **THEN** ve que la contraseña ya ha cambiado y puede reintentar solo el cierre

### Requirement: Enlace no válido
La web SHALL explicar que un enlace no sirve y ofrecer pedir otro.

#### Scenario: Enlace caducado o ya usado
- **WHEN** alguien abre un enlace caducado o ya usado
- **THEN** ve la explicación y el formulario para pedir otro

#### Scenario: Página abierta sin enlace
- **WHEN** alguien abre directamente la página de contraseña nueva, con o sin sesión
- **THEN** no ve el formulario de contraseña y puede pedir un enlace
