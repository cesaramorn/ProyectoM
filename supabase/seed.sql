-- Datos inventados para el proyecto de desarrollo. NO ejecutar en producción.
--
-- No incluir nunca datos ni emails reales. Los id son fijos para poder repetirlo sin duplicar
-- filas; no restaura las que se hayan editado.

insert into public."Palabras" (id, palabra, autor, definicion) values
  ('00000000-0000-4000-8000-000000000101', 'Sofanauta', 'César', 'Persona que explora el universo sin levantarse del sofá.'),
  ('00000000-0000-4000-8000-000000000102', 'Croquetear', 'Mónica', 'Rodar por la cama buscando la postura perfecta.'),
  ('00000000-0000-4000-8000-000000000103', 'Lunestesia', 'César', 'Estado de sueño profundo propio de los lunes.')
on conflict (id) do nothing;

-- Uno con varias fotos, incluida una vertical, y dos del mismo año.
insert into public."Viajes" (id, nombre, fecha, descripcion, imagenes) values
  ('00000000-0000-4000-8000-000000000201', 'Villa Ejemplo', 'marzo de 2024', 'Un pueblo inventado con mucho viento.',
   array['data:image/svg+xml,%3Csvg xmlns=''http://www.w3.org/2000/svg'' viewBox=''0 0 4 3''%3E%3Crect width=''4'' height=''3'' fill=''%237fb7be''/%3E%3C/svg%3E']),
  ('00000000-0000-4000-8000-000000000202', 'Isla de Prueba', 'agosto de 2025', 'Playas imaginarias y helados de mentira.',
   array[
     'data:image/svg+xml,%3Csvg xmlns=''http://www.w3.org/2000/svg'' viewBox=''0 0 4 3''%3E%3Crect width=''4'' height=''3'' fill=''%23f2c078''/%3E%3C/svg%3E',
     'data:image/svg+xml,%3Csvg xmlns=''http://www.w3.org/2000/svg'' viewBox=''0 0 3 4''%3E%3Crect width=''3'' height=''4'' fill=''%23d98c5f''/%3E%3C/svg%3E',
     'data:image/svg+xml,%3Csvg xmlns=''http://www.w3.org/2000/svg'' viewBox=''0 0 4 3''%3E%3Crect width=''4'' height=''3'' fill=''%235f9ed9''/%3E%3C/svg%3E'
   ]),
  ('00000000-0000-4000-8000-000000000203', 'Monte Ficticio', 'diciembre de 2024', 'Una excursión que nunca ocurrió.',
   array['data:image/svg+xml,%3Csvg xmlns=''http://www.w3.org/2000/svg'' viewBox=''0 0 4 3''%3E%3Crect width=''4'' height=''3'' fill=''%2398a886''/%3E%3C/svg%3E'])
on conflict (id) do nothing;

insert into public."Recetas" (id, titulo, descripcion, ingredientes, preparacion, tiempo, imagen, etiquetas) values
  ('00000000-0000-4000-8000-000000000301', 'Tortilla de prueba', 'Receta completa, con foto.',
   '["4 huevos", "2 patatas", "Sal"]', '["Freír las patatas.", "Batir los huevos.", "Cuajar la tortilla."]',
   30, 'data:image/svg+xml,%3Csvg xmlns=''http://www.w3.org/2000/svg'' viewBox=''0 0 4 3''%3E%3Crect width=''4'' height=''3'' fill=''%23f4b400''/%3E%3C/svg%3E', '{cena,huevos}'),
  ('00000000-0000-4000-8000-000000000302', 'Ensalada inventada', 'Sin foto.',
   '["Lechuga", "Tomate", "Aceite"]', '["Cortar.", "Mezclar y aliñar."]', 10, null, '{rápida,verano}'),
  ('00000000-0000-4000-8000-000000000303', 'Receta mínima', null, null, null, null, null, '{}')
on conflict (id) do nothing;

insert into public."Planes" (id, descripcion, completado) values
  ('00000000-0000-4000-8000-000000000401', 'Plan de ejemplo pendiente', false),
  ('00000000-0000-4000-8000-000000000402', 'Plan de ejemplo terminado', true)
on conflict (id) do nothing;

insert into public."Cartas" (id, titulo, autor, fecha, contenido) values
  ('00000000-0000-4000-8000-000000000501', 'Carta de prueba', 'César', 'enero de 2025', 'Texto inventado para comprobar que la tabla funciona.')
on conflict (id) do nothing;
