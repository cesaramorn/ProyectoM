import { describe, expect, it } from "vitest";

import { parsePgArray, toPgArray } from "./pgArray";

describe("parsePgArray", () => {
  it("devuelve igual un array", () => {
    expect(parsePgArray(["a", "b"])).toEqual(["a", "b"]);
  });

  it("interpreta el formato de Postgres", () => {
    expect(parsePgArray("{cena,sin gluten}")).toEqual(["cena", "sin gluten"]);
    expect(parsePgArray("{}")).toEqual([]);
  });

  it("interpreta un array en JSON", () => {
    expect(parsePgArray('["a","b"]')).toEqual(["a", "b"]);
  });

  it("devuelve un array vacío si no reconoce el valor", () => {
    expect(parsePgArray(null)).toEqual([]);
    expect(parsePgArray("texto suelto")).toEqual([]);
    expect(parsePgArray("3")).toEqual([]);
  });
});

describe("toPgArray", () => {
  it("genera el formato de Postgres", () => {
    expect(toPgArray(["cena", "rápida"])).toBe("{cena,rápida}");
  });

  it("devuelve {} si no hay elementos", () => {
    expect(toPgArray([])).toBe("{}");
    expect(toPgArray(undefined)).toBe("{}");
  });

  it("conserva los elementos al convertir en ambos sentidos", () => {
    const tags = ["cena", "sin gluten"];
    expect(parsePgArray(toPgArray(tags))).toEqual(tags);
  });
});
