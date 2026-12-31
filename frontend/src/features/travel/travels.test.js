import { describe, expect, it } from "vitest";

import { cleanFields, groupTravels, keepPhotoUrls, validateTravel } from "./travels";

describe("groupTravels", () => {
  it("ordena los años y los meses del más reciente al más antiguo", () => {
    const groups = groupTravels([
      { nombre: "A", fecha: "marzo de 2024" },
      { nombre: "B", fecha: "agosto de 2025" },
      { nombre: "C", fecha: "Diciembre de 2024" },
    ]);

    expect(groups.map((g) => [g.year, g.travels.map((t) => t.nombre)]))
      .toEqual([[2025, ["B"]], [2024, ["C", "A"]]]);
  });

  it("ordena por nombre los del mismo mes, sin modificar la lista", () => {
    const travels = [
      { nombre: "Zamora", fecha: "marzo de 2024" },
      { nombre: "Ávila", fecha: "marzo de 2024" },
    ];

    expect(groupTravels(travels)[0].travels.map((t) => t.nombre)).toEqual(["Ávila", "Zamora"]);
    expect(travels[0].nombre).toBe("Zamora");
  });

  it("no devuelve grupos si no hay viajes", () => {
    expect(groupTravels([])).toEqual([]);
  });
});

describe("keepPhotoUrls", () => {
  it("conserva los enlaces que ya había y usa los nuevos para el resto", () => {
    const previous = [{ id: 1, fotos: [
      { imagen: "a", imagenUrl: "a-viejo" },
      { imagen: "b", imagenUrl: null },
    ] }];
    const loaded = [{ id: 1, nombre: "Nuevo", fotos: [
      { imagen: "c", imagenUrl: "c-nuevo" },
      { imagen: "b", imagenUrl: "b-nuevo" },
      { imagen: "a", imagenUrl: "a-nuevo" },
    ] }];

    expect(keepPhotoUrls(loaded, previous)).toEqual([{ id: 1, nombre: "Nuevo", fotos: [
      { imagen: "c", imagenUrl: "c-nuevo" },
      { imagen: "b", imagenUrl: "b-nuevo" },
      { imagen: "a", imagenUrl: "a-viejo" },
    ] }]);
  });
});

describe("cleanFields", () => {
  it("quita los espacios sobrantes y conserva los saltos de línea", () => {
    expect(cleanFields({ nombre: "  Villa   Ejemplo ", mes: "marzo", anio: " 2024 ", descripcion: " Uno\n\nDos " }))
      .toEqual({ nombre: "Villa Ejemplo", mes: "marzo", anio: "2024", descripcion: "Uno\n\nDos" });
  });
});

describe("validateTravel", () => {
  const today = new Date(2025, 5, 15);
  const fields = { nombre: "Villa Ejemplo", mes: "marzo", anio: "2024", descripcion: "" };

  it.each([1, 8])("acepta un viaje sin descripción y con %i fotos", (count) => {
    expect(validateTravel(fields, count, today)).toEqual({});
  });

  it.each([[0, "al menos una"], [9, "8 fotos"]])("rechaza %i fotos", (count, text) => {
    expect(validateTravel(fields, count, today).fotos).toContain(text);
  });

  it("avisa de todo lo que falta, en el orden del formulario", () => {
    const errors = validateTravel({ nombre: "", mes: "", anio: "", descripcion: "" }, 0, today);

    expect(Object.keys(errors)).toEqual(["nombre", "mes", "anio", "fotos"]);
  });

  it.each(["24", "1899", "abcd", "20245"])("rechaza el año «%s»", (anio) => {
    expect(validateTravel({ ...fields, anio }, 1, today).anio).toContain("año válido");
  });

  it("acepta el mes actual y rechaza el siguiente", () => {
    expect(validateTravel({ ...fields, mes: "junio", anio: "2025" }, 1, today)).toEqual({});
    expect(validateTravel({ ...fields, mes: "julio", anio: "2025" }, 1, today).mes).toContain("futura");
  });

  it("rechaza un año futuro aunque falte el mes", () => {
    expect(validateTravel({ ...fields, mes: "", anio: "2026" }, 1, today))
      .toEqual({ mes: "Elige el mes.", anio: "La fecha no puede ser futura." });
  });
});
