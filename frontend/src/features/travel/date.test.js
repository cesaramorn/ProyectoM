import { describe, expect, it } from "vitest";

import { parseSpanishMonthYear } from "./date";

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
