# navigation-menu Specification

## Purpose

Define cómo se llega a cada página de la web desde el menú, tanto en el inicio como en las páginas
internas, en escritorio y en móvil, con ratón o con teclado.

## Requirements

### Requirement: Opciones según la sesión
El menú SHALL mostrar las páginas internas y «Salir» solo con sesión iniciada, y el acceso al login
solo sin ella.

#### Scenario: Con sesión
- **WHEN** alguien con sesión abre el menú
- **THEN** ve Inicio, Diccionario, Recetas, Viajes y Salir

#### Scenario: Sin sesión
- **WHEN** alguien sin sesión abre el menú
- **THEN** ve Inicio e Iniciar sesión

#### Scenario: Sesión sin comprobar
- **WHEN** la web aún está recuperando la sesión guardada
- **THEN** el menú del inicio no muestra opciones que después vayan a cambiar

### Requirement: Todas las opciones accesibles
El menú SHALL mostrar todas sus opciones a la vez en pantallas de más de 768px y, en las demás,
mediante un botón que las despliega. MUST indicar la página actual.

#### Scenario: Escritorio
- **WHEN** alguien con sesión ve el menú en una pantalla de más de 768px
- **THEN** ve las cinco opciones sin pulsar nada más, con la página actual marcada

#### Scenario: Móvil
- **WHEN** alguien pulsa el botón del menú en una pantalla de 768px o menos
- **THEN** se despliegan todas las opciones

#### Scenario: Cerrar el desplegable
- **WHEN** alguien elige una opción, pulsa Escape o pulsa fuera del desplegable
- **THEN** el desplegable se cierra

### Requirement: El título del inicio abre el menú
La frase del inicio SHALL mostrar y ocultar el menú, con una pista visual mientras está oculto.

#### Scenario: Abrir el menú
- **WHEN** alguien pulsa la frase, o la enfoca con el teclado y pulsa Intro
- **THEN** aparece el menú y la pista desaparece

#### Scenario: Menú oculto
- **WHEN** el menú está oculto y alguien recorre la página con el tabulador
- **THEN** el foco no pasa por sus opciones

### Requirement: Movimiento reducido
La web SHALL detener las animaciones decorativas si el dispositivo pide reducir el movimiento.

#### Scenario: Preferencia activada
- **WHEN** alguien con movimiento reducido abre la web
- **THEN** las nubes y la pista del inicio se ven quietas
