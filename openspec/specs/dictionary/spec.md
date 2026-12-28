# dictionary Specification

## Purpose

Permite a César y Mónica consultar y mantener su diccionario de palabras propias, con la presentación de
un diccionario y sabiendo de quién es cada palabra.

## Requirements

### Requirement: Palabras agrupadas por letra
La página SHALL mostrar las palabras en orden alfabético español, agrupadas por su inicial, sin
distinguir mayúsculas ni tildes.

#### Scenario: Inicial con tilde
- **WHEN** hay una palabra que empieza por «Á» y otra por «A»
- **THEN** las dos aparecen en el grupo de la A

#### Scenario: Letra Ñ
- **WHEN** hay una palabra que empieza por «Ñ»
- **THEN** aparece en su propio grupo, entre la N y la O

#### Scenario: Inicial que no es una letra
- **WHEN** una palabra empieza por un número o un signo
- **THEN** aparece en un grupo «#»

### Requirement: Índice alfabético
La página SHALL ofrecer un índice con todas las letras que permita saltar a cada grupo visible. Las
letras sin palabras MUST NOT poder activarse.

#### Scenario: Letra con palabras
- **WHEN** alguien elige en el índice una letra con palabras
- **THEN** la página se desplaza hasta su grupo, sin que el menú lo tape

#### Scenario: Letra sin palabras
- **WHEN** una letra no tiene palabras visibles
- **THEN** aparece atenuada y no se puede activar

### Requirement: Autor reconocible
Cada palabra SHALL mostrar el nombre de su autor y un color propio de él, de forma que el color no sea
la única manera de distinguirlo.

#### Scenario: Palabras de distinto autor
- **WHEN** se muestran una palabra de César y otra de Mónica
- **THEN** cada una lleva su nombre y un color distinto

### Requirement: Buscar y filtrar palabras
La página SHALL permitir buscar en la palabra y la definición, sin distinguir mayúsculas ni tildes, y
filtrar por autor. Los dos criterios se combinan.

#### Scenario: Búsqueda sin tildes
- **WHEN** alguien busca «sofa» y una definición contiene «sofá»
- **THEN** la palabra aparece en los resultados

#### Scenario: Búsqueda y autor
- **WHEN** alguien busca un texto con el filtro de Mónica activo
- **THEN** solo ve palabras de Mónica que contienen ese texto

#### Scenario: Sin resultados
- **WHEN** ninguna palabra cumple los criterios
- **THEN** ve un aviso y puede quitar la búsqueda y el filtro

### Requirement: Añadir palabras
La página SHALL permitir a cualquier miembro añadir una palabra con su definición y su autor, que MUST
ser Mónica o César. Los tres datos son obligatorios.

#### Scenario: Palabra completa
- **WHEN** un miembro rellena los tres datos y guarda
- **THEN** el formulario se cierra y la palabra aparece en su letra

#### Scenario: Datos sin rellenar
- **WHEN** falta algún dato o solo contiene espacios
- **THEN** ve qué falta y no se guarda nada

### Requirement: Sin palabras repetidas
El sistema SHALL impedir que haya dos veces la misma palabra, sin distinguir mayúsculas ni espacios
sobrantes. Las tildes sí distinguen palabras.

#### Scenario: Palabra existente
- **WHEN** un miembro intenta guardar «croquetear» y ya existe «Croquetear»
- **THEN** ve que ya está en el diccionario, no se guarda y conserva lo escrito

#### Scenario: Añadida desde otro dispositivo
- **WHEN** la palabra se ha añadido desde otro dispositivo después de cargar la página
- **THEN** tampoco se guarda y ve el mismo aviso

#### Scenario: Solo cambia la tilde
- **WHEN** existe «papa» y un miembro añade «papá»
- **THEN** la palabra se guarda

#### Scenario: Editar sin cambiar la palabra
- **WHEN** un miembro edita solo la definición de una palabra
- **THEN** el cambio se guarda sin aviso de repetición

### Requirement: Editar palabras
La página SHALL permitir a cualquier miembro editar todos los datos de cualquier palabra, sea quien sea
su autor.

#### Scenario: Palabra del otro autor
- **WHEN** un miembro corrige una palabra atribuida al otro y guarda
- **THEN** el cambio se guarda y se ve en la página

#### Scenario: Palabra ya borrada
- **WHEN** un miembro guarda una palabra que se ha borrado desde otro dispositivo
- **THEN** ve que ya no existe y no se da por guardada

### Requirement: Borrar palabras con confirmación
La página SHALL pedir confirmación, nombrando la palabra, antes de borrarla.

#### Scenario: Confirmar
- **WHEN** un miembro confirma el borrado
- **THEN** la palabra desaparece de la página

#### Scenario: Cancelar
- **WHEN** un miembro cancela el borrado
- **THEN** la palabra se conserva

### Requirement: Guardado sin pérdidas ni duplicados
Mientras se guarda o se borra, la página SHALL indicarlo e impedir repetir la acción. Si falla, MUST
conservar lo escrito y explicar el problema en español.

#### Scenario: Fallo al guardar
- **WHEN** se pierde la conexión al guardar
- **THEN** el formulario sigue abierto con lo escrito, muestra el error y permite reintentar

#### Scenario: Doble pulsación
- **WHEN** alguien pulsa dos veces el botón de guardar
- **THEN** solo se guarda una palabra

#### Scenario: Pulsación fuera del formulario
- **WHEN** alguien pulsa fuera del formulario abierto
- **THEN** el formulario sigue abierto con lo escrito

### Requirement: Estado de la página
La página SHALL distinguir entre la carga en curso, un fallo al cargar y un diccionario sin palabras.

#### Scenario: Fallo al cargar
- **WHEN** no se pueden obtener las palabras
- **THEN** ve un error en español y puede reintentar, sin que parezca que el diccionario está vacío

#### Scenario: Diccionario vacío
- **WHEN** no hay ninguna palabra guardada
- **THEN** ve una invitación a añadir la primera

### Requirement: Uso con teclado y en móvil
Todas las acciones del diccionario SHALL poder usarse con teclado y en pantallas de menos de 768px, sin
depender de pasar el ratón por encima.

#### Scenario: Formulario con teclado
- **WHEN** alguien abre el formulario con el teclado y pulsa Escape
- **THEN** se cierra y el foco vuelve al botón que lo abrió

#### Scenario: Móvil
- **WHEN** alguien abre el diccionario en un móvil
- **THEN** ve los botones de editar y borrar de cada palabra sin desplazamiento horizontal
