# private-images Specification

## Purpose

Mantiene privadas las fotos de recetas y viajes, controla qué archivos se pueden subir y evita
conservar las que ya no se usan.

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
El sistema SHALL aceptar solo archivos JPG, PNG, WebP, GIF o AVIF de 8 MB como máximo. En viajes, donde la
web reduce la foto antes de subirla, el archivo elegido MUST poder ocupar hasta 30 MB.

#### Scenario: Archivo no válido
- **WHEN** un miembro elige un archivo de otro tipo o que supera el tamaño permitido
- **THEN** la web explica el motivo en español y no lo sube

#### Scenario: Foto de viaje de más de 8 MB
- **WHEN** un miembro elige para un viaje una foto de 12 MB
- **THEN** la web la acepta y sube la versión reducida

#### Scenario: Subida sin pasar por el formulario
- **WHEN** se envía un archivo no válido directamente al almacenamiento
- **THEN** el almacenamiento lo rechaza

### Requirement: Editar una receta conserva su foto
La web SHALL conservar la foto de una receta cuando se edita sin elegir otra.

#### Scenario: Edición sin foto nueva
- **WHEN** un miembro cambia el título de una receta con foto y guarda
- **THEN** la receta sigue mostrando la misma foto, también al volver otro día

### Requirement: Las fotos sin uso se eliminan
El sistema SHALL eliminar el archivo de una foto cuando su receta se elimina o pasa a tener otra, y cuando se
quita de un viaje o el viaje se elimina.

#### Scenario: Cambio de foto
- **WHEN** un miembro guarda una receta con una foto nueva
- **THEN** la receta muestra la nueva y el archivo anterior se elimina

#### Scenario: Receta eliminada
- **WHEN** un miembro elimina una receta con foto
- **THEN** se eliminan la receta y el archivo

#### Scenario: Foto quitada de un viaje
- **WHEN** un miembro quita una foto de un viaje y guarda
- **THEN** se elimina su archivo y se conservan los demás

#### Scenario: Viaje eliminado
- **WHEN** un miembro elimina un viaje
- **THEN** se eliminan el viaje y los archivos de todas sus fotos

#### Scenario: No se puede guardar la receta
- **WHEN** falla el guardado después de subir una foto nueva
- **THEN** la receta conserva la foto anterior y se elimina la recién subida

#### Scenario: No se puede guardar el viaje
- **WHEN** falla la subida de una foto o el sistema rechaza el guardado
- **THEN** el viaje conserva las fotos anteriores y se eliminan las recién subidas

#### Scenario: Conexión perdida al guardar el viaje
- **WHEN** se pierde la conexión al guardar y no se sabe si el viaje se ha guardado
- **THEN** las fotos recién subidas no se eliminan, para que el viaje no pueda quedar con fotos rotas

#### Scenario: No se puede eliminar el archivo
- **WHEN** la receta o el viaje se guarda o se elimina, pero falla el borrado de un archivo
- **THEN** la operación se considera correcta

### Requirement: Fotos de viajes reducidas antes de subirlas
La web SHALL reducir las fotos de viajes a un máximo de 1600 píxeles por lado antes de subirlas, sin
deformarlas ni ampliarlas, y sin conservar la ubicación que pueda llevar el archivo.

#### Scenario: Foto grande
- **WHEN** un miembro añade a un viaje una foto de 4000 × 3000 píxeles
- **THEN** se guarda una de 1600 × 1200

#### Scenario: Foto pequeña
- **WHEN** un miembro añade una foto de 800 × 600 píxeles
- **THEN** conserva ese tamaño

#### Scenario: Foto hecha con el móvil girado
- **WHEN** la foto lleva la orientación indicada en el archivo
- **THEN** se ve derecha

#### Scenario: Foto con ubicación
- **WHEN** el archivo original incluye dónde se hizo la foto
- **THEN** el archivo guardado no lo incluye

#### Scenario: Archivo que no se puede leer
- **WHEN** el navegador no puede abrir una de las fotos elegidas
- **THEN** la web lo explica en español y no la añade
