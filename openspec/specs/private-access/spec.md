# private-access Specification

## Purpose

Garantiza que el contenido personal de la web solo esté al alcance de las cuentas autorizadas y que
las páginas internas no se abran sin iniciar sesión.

## Requirements

### Requirement: Solo los miembros acceden a los datos
El sistema SHALL permitir leer palabras, viajes, recetas, cartas y planes únicamente a las cuentas
registradas como miembros.

#### Scenario: Cuenta miembro
- **WHEN** una cuenta miembro consulta cualquiera de esos contenidos
- **THEN** recibe todas sus filas

#### Scenario: Cuenta que no es miembro
- **WHEN** una cuenta con sesión iniciada que no es miembro consulta esos contenidos
- **THEN** no recibe ninguna fila

#### Scenario: Sin sesión
- **WHEN** alguien sin sesión consulta esos contenidos directamente en Supabase
- **THEN** la petición se rechaza por falta de permisos

### Requirement: Solo los miembros modifican recetas y planes
El sistema SHALL permitir crear, editar y eliminar recetas y planes únicamente a los miembros. El
resto de contenidos MUST ser de solo lectura desde la web.

#### Scenario: Miembro edita una receta
- **WHEN** un miembro crea, edita o elimina una receta
- **THEN** el cambio se guarda

#### Scenario: No miembro intenta escribir
- **WHEN** una cuenta que no es miembro intenta crear, editar o eliminar una receta o un plan
- **THEN** no cambia ningún dato

#### Scenario: Contenido de solo lectura
- **WHEN** un miembro intenta modificar palabras, viajes o cartas desde la API pública
- **THEN** la petición se rechaza

### Requirement: La lista de miembros no se gestiona desde la web
El sistema SHALL impedir que una cuenta consulte o cambie la lista de miembros mediante la API
pública, incluida la de un miembro.

#### Scenario: Intento de añadirse
- **WHEN** una cuenta con sesión intenta añadirse a la lista de miembros
- **THEN** la petición se rechaza y la lista no cambia

### Requirement: Registro cerrado
El sistema SHALL rechazar la creación de cuentas nuevas por parte de visitantes.

#### Scenario: Intento de registro
- **WHEN** un visitante intenta registrarse
- **THEN** no se crea ninguna cuenta

### Requirement: Las páginas internas exigen sesión
La web SHALL llevar a la página de inicio de sesión a quien abra una página interna sin sesión.

#### Scenario: Sin sesión
- **WHEN** alguien sin sesión abre la página de viajes, diccionario o recetas
- **THEN** ve la página de inicio de sesión y no la página interna

#### Scenario: Sesión guardada
- **WHEN** alguien con una sesión válida recarga una página interna
- **THEN** permanece en ella, sin pasar por el inicio de sesión

#### Scenario: Cierre de sesión
- **WHEN** alguien cierra la sesión desde una página interna
- **THEN** la web lo lleva a la página de inicio de sesión

### Requirement: Volver a la página solicitada
La web SHALL abrir, tras iniciar sesión, la página interna que se había solicitado.

#### Scenario: Con página solicitada
- **WHEN** alguien sin sesión abre recetas e inicia sesión correctamente
- **THEN** llega a recetas

#### Scenario: Sin página solicitada
- **WHEN** alguien abre directamente el inicio de sesión y entra
- **THEN** llega a la página de inicio

### Requirement: La recuperación de contraseña sigue disponible
La web SHALL permitir restablecer la contraseña desde el enlace del email sin exigir un inicio de
sesión previo.

#### Scenario: Enlace de recuperación
- **WHEN** alguien abre un enlace de recuperación válido
- **THEN** ve el formulario para elegir una contraseña nueva
