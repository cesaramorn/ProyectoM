export const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

/**
 * Separa una fecha como "marzo de 2024" en mes y año.
 *
 * @param {string} dateString Mes y año en castellano, separados por " de ".
 * @return {{mes: string, anio: string}} Mes en minúsculas y año, como los usa el formulario.
 */
export function splitMonthYear(dateString) {
  const [mes = "", anio = ""] = dateString
    .toLowerCase()
    .split(" de ");

  return { mes, anio };
}

/**
 * Une mes y año con el formato de la columna `fecha`, que la tabla comprueba.
 *
 * @param {string} mes Uno de `MONTHS`.
 * @param {string} anio Año con cuatro cifras.
 * @return {string} Fecha como "marzo de 2024".
 */
export function joinMonthYear(mes, anio) {
  return `${mes} de ${anio}`;
}

/**
 * Convierte una fecha como "marzo de 2024" en un objeto `Date`.
 *
 * @param {string} dateString Mes y año en castellano, separados por " de ".
 * @return {Date} Primer día de ese mes, o una fecha inválida si el mes no se reconoce.
 */
export function parseSpanishMonthYear(dateString) {
  const { mes, anio } = splitMonthYear(dateString);
  const month = MONTHS.indexOf(mes);

  return new Date(Number(anio), month === -1 ? NaN : month, 1);
}
