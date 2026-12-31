-- Elimina la columna de la foto única, sustituida por `imagenes`.
--
-- Ejecutar solo con la web de varias fotos ya publicada: la anterior leía esta columna.

alter table public."Viajes" drop column imagen;
