# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Solo los miembros modifican recetas y planes`
- TO: `### Requirement: Solo los miembros modifican palabras, recetas y planes`

## MODIFIED Requirements

### Requirement: Solo los miembros modifican palabras, recetas y planes
El sistema SHALL permitir crear, editar y eliminar palabras, recetas y planes únicamente a los miembros.
El resto de contenidos MUST ser de solo lectura desde la web.

#### Scenario: Miembro edita una receta
- **WHEN** un miembro crea, edita o elimina una receta
- **THEN** el cambio se guarda

#### Scenario: Miembro edita una palabra
- **WHEN** un miembro crea, edita o elimina una palabra, sea quien sea su autor
- **THEN** el cambio se guarda

#### Scenario: No miembro intenta escribir
- **WHEN** una cuenta que no es miembro intenta crear, editar o eliminar una palabra, una receta o un plan
- **THEN** no cambia ningún dato

#### Scenario: Contenido de solo lectura
- **WHEN** un miembro intenta modificar viajes o cartas desde la API pública
- **THEN** la petición se rechaza
