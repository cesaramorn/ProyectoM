# travels Specification

## Purpose

Permite a César y Mónica recordar sus viajes en un álbum ordenado por años, con unas pocas fotos de cada
uno, y mantenerlo desde la web.

## Requirements

### Requirement: Álbum agrupado por años
La página SHALL mostrar los viajes agrupados por año, del más reciente al más antiguo, también dentro de
cada año. De cada viaje MUST verse la portada, el nombre y el mes.

#### Scenario: Viajes de varios años
- **WHEN** hay viajes de marzo de 2024, diciembre de 2024 y agosto de 2025
- **THEN** aparece primero 2025 y, dentro de 2024, diciembre antes que marzo

#### Scenario: Viaje con varias fotos
- **WHEN** un viaje tiene más de una foto
- **THEN** su postal muestra la primera e indica cuántas hay

#### Scenario: Portada no disponible
- **WHEN** no se puede obtener la portada de un viaje
- **THEN** su postal se muestra sin foto y se puede abrir igualmente

### Requirement: Abrir un viaje
La página SHALL mostrar, al elegir un viaje, sus fotos, su fecha y su descripción, en una dirección propia.

#### Scenario: Volver atrás
- **WHEN** alguien abre un viaje desde el álbum y usa «atrás» en el navegador
- **THEN** el viaje se cierra y sigue en el álbum, en el mismo punto

#### Scenario: Dirección directa
- **WHEN** un miembro abre directamente la dirección de un viaje
- **THEN** ve ese viaje y, al cerrarlo, el álbum

#### Scenario: Viaje inexistente
- **WHEN** la dirección es de un viaje que no existe
- **THEN** ve el álbum con un aviso de que el viaje no existe

### Requirement: Pasar entre las fotos
Un viaje con varias fotos SHALL permitir pasar de una a otra deslizando, con botones y con el teclado, e
indicar cuál se está viendo. Cada foto MUST verse entera.

#### Scenario: Foto siguiente
- **WHEN** alguien ve la primera de cinco fotos y pasa a la siguiente por cualquiera de esos medios
- **THEN** ve la segunda, con la indicación «2 de 5»

#### Scenario: Primera y última
- **WHEN** alguien ve la primera o la última foto
- **THEN** no puede pasar más allá en ese sentido

#### Scenario: Una sola foto
- **WHEN** el viaje tiene una sola foto
- **THEN** no hay controles para pasar de foto

#### Scenario: Foto vertical
- **WHEN** una foto es vertical
- **THEN** se ve completa, sin recortar

### Requirement: Añadir viajes
La página SHALL permitir a cualquier miembro añadir un viaje con nombre, mes, año, descripción y fotos. La
descripción es opcional y la fecha MUST NOT ser futura.

#### Scenario: Viaje completo
- **WHEN** un miembro rellena los datos, elige una foto y guarda
- **THEN** el formulario se cierra y el viaje aparece en su año

#### Scenario: Datos sin rellenar
- **WHEN** falta el nombre, el mes, el año o la foto
- **THEN** ve qué falta y no se guarda nada

#### Scenario: Fecha futura
- **WHEN** un miembro elige un mes posterior al actual
- **THEN** ve que la fecha no puede ser futura y no se guarda nada

#### Scenario: Sin descripción
- **WHEN** un miembro guarda un viaje sin descripción
- **THEN** el viaje se guarda y se muestra sin ese texto

### Requirement: Entre una y ocho fotos por viaje
El sistema SHALL exigir que cada viaje tenga entre 1 y 8 fotos.

#### Scenario: Una sola foto
- **WHEN** un miembro guarda un viaje con una foto
- **THEN** el viaje se guarda

#### Scenario: Se eligen más de las que caben
- **WHEN** un viaje tiene 6 fotos y un miembro elige otras 4
- **THEN** se añaden las 2 primeras y ve que el máximo es 8

#### Scenario: Máximo alcanzado
- **WHEN** un viaje tiene 8 fotos
- **THEN** no se pueden añadir más hasta quitar alguna

#### Scenario: Guardado sin pasar por el formulario
- **WHEN** se intenta guardar un viaje con 0 o 9 fotos directamente en Supabase
- **THEN** el guardado se rechaza

### Requirement: Organizar las fotos
El formulario SHALL permitir elegir varias fotos a la vez, quitarlas y cambiar su orden. La primera MUST ser
la portada.

#### Scenario: Cambiar la portada
- **WHEN** un miembro mueve la segunda foto al primer lugar y guarda
- **THEN** esa foto es la portada del viaje

#### Scenario: Quitar una foto
- **WHEN** un miembro quita una foto y guarda
- **THEN** el viaje deja de mostrarla y conserva las demás en su orden

#### Scenario: Cancelar
- **WHEN** un miembro quita o reordena fotos y cancela
- **THEN** el viaje queda como estaba

### Requirement: Editar viajes
La página SHALL permitir a cualquier miembro editar todos los datos de cualquier viaje.

#### Scenario: Cambio de datos
- **WHEN** un miembro cambia la descripción y guarda
- **THEN** el viaje muestra el texto nuevo y conserva sus fotos

#### Scenario: Viaje ya borrado
- **WHEN** un miembro guarda un viaje que se ha borrado desde otro dispositivo
- **THEN** ve que ya no existe y no se da por guardado

### Requirement: Borrar viajes con confirmación
La página SHALL pedir confirmación, nombrando el viaje y avisando de que se borran sus fotos.

#### Scenario: Confirmar
- **WHEN** un miembro confirma el borrado
- **THEN** el viaje desaparece y ve el álbum

#### Scenario: Cancelar
- **WHEN** un miembro cancela el borrado
- **THEN** el viaje se conserva

### Requirement: Guardado de viajes sin pérdidas ni duplicados
Mientras se guarda o se borra, la página SHALL indicarlo e impedir repetir la acción. Si falla, MUST
conservar lo escrito y las fotos elegidas, y explicar el problema en español.

#### Scenario: Fallo al subir una foto
- **WHEN** falla la subida de una de las fotos
- **THEN** el viaje no se guarda y el formulario sigue abierto con todo lo elegido

#### Scenario: Doble pulsación
- **WHEN** alguien pulsa dos veces el botón de guardar
- **THEN** solo se guarda un viaje

#### Scenario: Pulsación fuera del formulario
- **WHEN** alguien pulsa fuera del formulario abierto
- **THEN** el formulario sigue abierto con lo escrito

### Requirement: Estado de la página de viajes
La página SHALL distinguir entre la carga en curso, un fallo al cargar y un álbum sin viajes.

#### Scenario: Fallo al cargar
- **WHEN** no se pueden obtener los viajes
- **THEN** ve un error en español y puede reintentar, sin que parezca que el álbum está vacío

#### Scenario: Álbum vacío
- **WHEN** no hay ningún viaje guardado
- **THEN** ve una invitación a añadir el primero

### Requirement: Viajes con teclado y en móvil
Todas las acciones SHALL poder usarse con teclado y en pantallas de menos de 768px, sin depender de pasar el
ratón por encima.

#### Scenario: Cerrar con el teclado
- **WHEN** alguien abre un viaje desde el álbum con el teclado y pulsa Escape
- **THEN** se cierra y el foco vuelve a su postal

#### Scenario: Formulario sobre un viaje
- **WHEN** alguien edita un viaje abierto y pulsa Escape
- **THEN** solo se cierra el formulario

#### Scenario: Móvil
- **WHEN** alguien abre un viaje en un móvil
- **THEN** ve las fotos, el texto y los botones sin desplazamiento horizontal de la página
