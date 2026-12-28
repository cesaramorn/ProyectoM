import { describe, expect, it } from "vitest";

import { getWordErrorMessage, WORD_NOT_FOUND } from "./wordErrors";

describe("getWordErrorMessage", () => {
  it.each([
    [WORD_NOT_FOUND, "ya no existe"],
    ["23505", "ya está en el diccionario"],
    ["42501", "no tiene permisos"],
    ["PGRST301", "Vuelve a iniciar sesión"],
    ["PGRST303", "Vuelve a iniciar sesión"],
    ["", "conexión"],
  ])("traduce el código «%s»", (code, text) => {
    expect(getWordErrorMessage({ code, message: "english" })).toContain(text);
  });

  it.each([[{ code: "99999" }], [new Error("english")], [undefined]])(
    "da un mensaje general si no lo conoce",
    (error) => {
      expect(getWordErrorMessage(error)).toBe("Ha ocurrido un error inesperado. Inténtalo de nuevo.");
    },
  );
});
