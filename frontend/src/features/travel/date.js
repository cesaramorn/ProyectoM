const months = {
  enero: 0,
  febrero: 1,
  marzo: 2,
  abril: 3,
  mayo: 4,
  junio: 5,
  julio: 6,
  agosto: 7,
  septiembre: 8,
  octubre: 9,
  noviembre: 10,
  diciembre: 11,
};

/**
 * Convierte una fecha como "marzo de 2024" en un objeto `Date`.
 *
 * @param {string} dateString Mes y año en castellano, separados por " de ".
 * @return {Date} Primer día de ese mes, o una fecha inválida si el mes no se reconoce.
 */
export function parseSpanishMonthYear(dateString) {
  const [monthName, year] = dateString
    .toLowerCase()
    .split(" de ");

  return new Date(Number(year), months[monthName], 1);
}