# private-images Specification

## Purpose

Mantiene privadas las fotos de recetas y viajes, controla qué archivos se pueden subir y evita
conservar las fotos de recetas que ya no se usan.

## Requirements

### Requirement: Las fotos son privadas
El sistema SHALL mostrar las fotos de recetas y viajes únicamente a los miembros, mediante enlaces
que caducan.

#### Scenario: Miembro ve las fotos
- **WHEN** un miembro abre recetas o viajes
- **THEN** ve las fotos, incluidas las guardadas antes de este cambio

#### Scenario: Enlace directo
- **WHEN** alguien abre la dirección pública antigua de una foto
- **THEN** la foto no se muestra

#### Scenario: Cuenta que no es miembro
- **WHEN** una cuenta que no es miembro pide un enlace a una foto
- **THEN** el sistema no se lo da

### Requirement: Un fallo en una foto no bloquea la página
La web SHALL mostrar el resto del contenido aunque no pueda obtener alguna foto.

#### Scenario: Foto no disponible
- **WHEN** no se puede obtener el enlace de la foto de una receta o un viaje
- **THEN** se muestra su información sin la foto

### Requirement: Subidas limitadas a imágenes
El sistema SHALL aceptar solo archivos JPG, PNG, WebP, GIF o AVIF de 8 MB como máximo.

#### Scenario: Archivo no válido
- **WHEN** un miembro elige un archivo de otro tipo o de más de 8 MB
- **THEN** la web explica el motivo en español y no lo sube

#### Scenario: Subida sin pasar por el formulario
- **WHEN** se envía un archivo no válido directamente al almacenamiento
- **THEN** el almacenamiento lo rechaza

### Requirement: Editar una receta conserva su foto
La web SHALL conservar la foto de una receta cuando se edita sin elegir otra.

#### Scenario: Edición sin foto nueva
- **WHEN** un miembro cambia el título de una receta con foto y guarda
- **THEN** la receta sigue mostrando la misma foto, también al volver otro día

### Requirement: Las fotos sin uso se eliminan
El sistema SHALL eliminar el archivo de una foto cuando su receta se elimina o pasa a tener otra.

#### Scenario: Cambio de foto
- **WHEN** un miembro guarda una receta con una foto nueva
- **THEN** la receta muestra la nueva y el archivo anterior se elimina

#### Scenario: Receta eliminada
- **WHEN** un miembro elimina una receta con foto
- **THEN** se eliminan la receta y el archivo

#### Scenario: No se puede guardar la receta
- **WHEN** falla el guardado después de subir una foto nueva
- **THEN** la receta conserva la foto anterior y se elimina la recién subida

#### Scenario: No se puede eliminar el archivo
- **WHEN** la receta se guarda o se elimina, pero falla el borrado del archivo
- **THEN** la operación sobre la receta se considera correcta
