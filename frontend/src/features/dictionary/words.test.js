import { describe, expect, it } from "vitest";

import { cleanFields, DUPLICATE_MESSAGE, filterWords, getInitial, groupWords, validateWord } from "./words";

/**
 * Crea filas mínimas a partir de una lista de palabras.
 *
 * @param {...string} names Palabras.
 * @return {object[]} Filas con `palabra`.
 */
const rows = (...names) => names.map((palabra) => ({ palabra }));

describe("getInitial", () => {
  it.each([
    ["árbol", "A"],
    ["Zeta", "Z"],
    ["ñoño", "Ñ"],
    ["n\u0303oño", "Ñ"],
    ["  casa", "C"],
    ["3x1", "#"],
    ["¡Ay!", "#"],
  ])("clasifica «%s» en %s", (word, letter) => {
    expect(getInitial(word)).toBe(letter);
  });
});

describe("groupWords", () => {
  it("ordena los grupos con la Ñ entre la N y la O, y los signos al principio", () => {
    const groups = groupWords(rows("oso", "ñu", "nube", "7up"));

    expect(groups.map((group) => group.letter)).toEqual(["#", "N", "Ñ", "O"]);
  });

  it("ordena dentro del grupo sin distinguir tildes ni mayúsculas", () => {
    const [group] = groupWords(rows("azul", "Árbol", "abeja"));

    expect(group.words).toEqual(rows("abeja", "Árbol", "azul"));
  });

  it("no modifica la lista recibida", () => {
    const words = rows("b", "a");
    groupWords(words);

    expect(words).toEqual(rows("b", "a"));
  });
});

describe("filterWords", () => {
  const sofa = { palabra: "Sofanauta", definicion: "Viaja sin levantarse del sofá.", autor: "César" };
  const cama = { palabra: "Croquetear", definicion: "Rodar por la cama.", autor: "Mónica" };
  const siesta = { palabra: "Siestear", definicion: "Dormir en el sofá.", autor: "Mónica" };
  const words = [sofa, cama, siesta];

  it("sin criterios devuelve todas", () => {
    expect(filterWords(words, { query: "  ", author: null })).toEqual(words);
  });

  it("busca en la palabra y en la definición, sin tildes ni mayúsculas", () => {
    expect(filterWords(words, { query: "SOFA", author: null })).toEqual([sofa, siesta]);
    expect(filterWords(words, { query: "croqué", author: null })).toEqual([cama]);
  });

  it("filtra por autor", () => {
    expect(filterWords(words, { query: "", author: "César" })).toEqual([sofa]);
  });

  it("combina texto y autor", () => {
    expect(filterWords(words, { query: "sofa", author: "Mónica" })).toEqual([siesta]);
  });

  it("devuelve una lista vacía si nada coincide", () => {
    expect(filterWords(words, { query: "nada", author: null })).toEqual([]);
  });

  it("admite palabras sin definición", () => {
    expect(filterWords([{ palabra: "Uno", definicion: null }], { query: "x", author: null })).toEqual([]);
  });
});

describe("cleanFields", () => {
  it("quita los espacios sobrantes y conserva los saltos de línea de la definición", () => {
    expect(cleanFields({ palabra: "  dos   palabras ", definicion: " a\nb ", autor: "César" }))
      .toEqual({ palabra: "dos palabras", definicion: "a\nb", autor: "César" });
  });
});

describe("validateWord", () => {
  const words = [{ id: "1", palabra: "Croquetear" }, { id: "2", palabra: "papa" }];
  const fields = { palabra: "nueva", definicion: "algo", autor: "Mónica" };

  /**
   * Valida los datos correctos con algún cambio, limpiándolos antes como el formulario.
   *
   * @param {object} changes Campos distintos.
   * @param {string} [currentId] Id de la palabra que se edita.
   * @return {object} Errores.
   */
  const validate = (changes, currentId) =>
    validateWord(cleanFields({ ...fields, ...changes }), words, currentId);

  it("acepta los datos completos", () => {
    expect(validate({})).toEqual({});
  });

  it("exige los tres datos, aunque solo tengan espacios", () => {
    expect(Object.keys(validate({ palabra: " ", definicion: "\n ", autor: "" })))
      .toEqual(["palabra", "definicion", "autor"]);
  });

  it("rechaza un autor desconocido", () => {
    expect(validate({ autor: "Monica" })).toHaveProperty("autor");
  });

  it("rechaza una palabra repetida con otras mayúsculas o espacios", () => {
    expect(validate({ palabra: " croqueteaR " })).toEqual({ palabra: DUPLICATE_MESSAGE });
  });

  it("las tildes distinguen palabras", () => {
    expect(validate({ palabra: "papá" })).toEqual({});
  });

  it("al editar no se compara consigo misma, pero sí con las demás", () => {
    expect(validate({ palabra: "croquetear" }, "1")).toEqual({});
    expect(validate({ palabra: "Papa" }, "1")).toHaveProperty("palabra");
  });
});
