import { joinMonthYear, MONTHS, parseSpanishMonthYear } from "./date";

/** Máximo de fotos por viaje. Es el mismo que admite la restricción de la tabla `Viajes`. */
export const MAX_PHOTOS = 8;

const MIN_YEAR = 1900;

/**
 * Agrupa los viajes por año, del más reciente al más antiguo, también dentro de cada año.
 *
 * @param {object[]} travels Viajes en cualquier orden. No se modifican.
 * @return {{year: number, travels: object[]}[]} Años con viajes. Los del mismo mes van por nombre.
 */
export function groupTravels(travels) {
  const sorted = [...travels].sort((a, b) =>
    parseSpanishMonthYear(b.fecha) - parseSpanishMonthYear(a.fecha)
      || a.nombre.localeCompare(b.nombre, "es")
  );
  const groups = [];

  sorted.forEach((travel) => {
    const year = parseSpanishMonthYear(travel.fecha).getFullYear();

    if (groups.at(-1)?.year !== year) groups.push({ year, travels: [] });
    groups.at(-1).travels.push(travel);
  });

  return groups;
}

/**
 * Conserva los enlaces a las fotos que ya se estaban mostrando.
 *
 * Cada carga trae enlaces nuevos para las mismas fotos, y con otra dirección el navegador las
 * descargaría todas otra vez después de cada cambio.
 *
 * @param {object[]} travels Viajes recién cargados.
 * @param {object[]} previous Viajes que había en la página.
 * @return {object[]} Los viajes cargados, con los enlaces anteriores de las fotos que siguen.
 */
export function keepPhotoUrls(travels, previous) {
  const urls = new Map(
    previous.flatMap((travel) => travel.fotos).map((foto) => [foto.imagen, foto.imagenUrl])
  );

  return travels.map((travel) => ({
    ...travel,
    fotos: travel.fotos.map((foto) => ({
      ...foto,
      imagenUrl: urls.get(foto.imagen) ?? foto.imagenUrl,
    })),
  }));
}

/**
 * Limpia los datos del formulario antes de validarlos y guardarlos.
 *
 * @param {{nombre: string, mes: string, anio: string, descripcion: string}} fields Datos escritos.
 * @return {{nombre: string, mes: string, anio: string, descripcion: string}} Datos sin espacios
 *   sobrantes. La descripción conserva sus saltos de línea.
 */
export function cleanFields({ nombre, mes, anio, descripcion }) {
  return {
    nombre: nombre.trim().replace(/\s+/g, " "),
    mes,
    anio: anio.trim(),
    descripcion: descripcion.trim(),
  };
}

/**
 * Comprueba los datos de un viaje ya limpios.
 *
 * @param {{nombre: string, mes: string, anio: string}} fields Resultado de `cleanFields`.
 * @param {number} photoCount Número de fotos elegidas.
 * @param {Date} [today] Fecha actual, para no admitir viajes futuros.
 * @return {{nombre?: string, mes?: string, anio?: string, fotos?: string}} Mensaje de cada campo con
 *   error, en el orden del formulario; vacío si todo es correcto.
 */
export function validateTravel({ nombre, mes, anio }, photoCount, today = new Date()) {
  const errors = {};
  const isMonthValid = MONTHS.includes(mes);
  const isYearValid = /^\d{4}$/.test(anio) && Number(anio) >= MIN_YEAR;

  if (!nombre) errors.nombre = "Escribe el nombre del viaje.";
  if (!isMonthValid) errors.mes = "Elige el mes.";

  if (!anio) errors.anio = "Escribe el año.";
  else if (!isYearValid) errors.anio = "Escribe un año válido, como 2024.";
  else if (Number(anio) > today.getFullYear()) errors.anio = "La fecha no puede ser futura.";
  else if (isMonthValid && parseSpanishMonthYear(joinMonthYear(mes, anio)) > today) {
    errors.mes = "La fecha no puede ser futura.";
  }

  if (photoCount < 1) errors.fotos = "Añade al menos una foto.";
  else if (photoCount > MAX_PHOTOS) errors.fotos = `El máximo es de ${MAX_PHOTOS} fotos.`;

  return errors;
}
