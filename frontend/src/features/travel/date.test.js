import { describe, expect, it } from "vitest";

import { joinMonthYear, MONTHS, parseSpanishMonthYear, splitMonthYear } from "./date";

describe("parseSpanishMonthYear", () => {
  it("devuelve el primer día del mes", () => {
    expect(parseSpanishMonthYear("marzo de 2024")).toEqual(new Date(2024, 2, 1));
  });

  it("no distingue mayúsculas", () => {
    expect(parseSpanishMonthYear("Diciembre de 2023")).toEqual(new Date(2023, 11, 1));
  });

  it("devuelve una fecha inválida si el mes no existe", () => {
    expect(parseSpanishMonthYear("brumario de 2024").getTime()).toBeNaN();
  });
});

describe("splitMonthYear y joinMonthYear", () => {
  it.each(MONTHS)("conservan %s al separar y volver a unir", (mes) => {
    const fecha = joinMonthYear(mes, "2024");

    expect(splitMonthYear(fecha)).toEqual({ mes, anio: "2024" });
    expect(parseSpanishMonthYear(fecha)).toEqual(new Date(2024, MONTHS.indexOf(mes), 1));
  });

  it("pasa el mes a minúsculas, para que coincida con la lista del formulario", () => {
    expect(splitMonthYear("Marzo de 2024").mes).toBe("marzo");
  });
});
