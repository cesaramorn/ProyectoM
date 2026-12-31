# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Solo los miembros modifican palabras, recetas y planes`
- TO: `### Requirement: Solo los miembros modifican palabras, recetas, viajes y planes`

## MODIFIED Requirements

### Requirement: Solo los miembros modifican palabras, recetas, viajes y planes
El sistema SHALL permitir crear, editar y eliminar palabras, recetas, viajes y planes únicamente a los
miembros. El resto de contenidos MUST ser de solo lectura desde la web.

#### Scenario: Miembro edita una receta
- **WHEN** un miembro crea, edita o elimina una receta
- **THEN** el cambio se guarda

#### Scenario: Miembro edita una palabra
- **WHEN** un miembro crea, edita o elimina una palabra, sea quien sea su autor
- **THEN** el cambio se guarda

#### Scenario: Miembro edita un viaje
- **WHEN** un miembro crea, edita o elimina un viaje, o sube o elimina sus fotos
- **THEN** el cambio se guarda

#### Scenario: No miembro intenta escribir
- **WHEN** una cuenta que no es miembro intenta crear, editar o eliminar una palabra, una receta, un viaje o un plan
- **THEN** no cambia ningún dato

#### Scenario: No miembro intenta cambiar fotos
- **WHEN** una cuenta que no es miembro intenta subir o eliminar una foto de viajes
- **THEN** no cambia ningún archivo

#### Scenario: Contenido de solo lectura
- **WHEN** un miembro intenta modificar cartas desde la API pública
- **THEN** la petición se rechaza
