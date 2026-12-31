import { describe, expect, it } from "vitest";

import { getWordErrorMessage, WORD_NOT_FOUND } from "./wordErrors";

describe("getWordErrorMessage", () => {
  it.each([
    [WORD_NOT_FOUND, "ya no existe"],
    ["23505", "ya está en el diccionario"],
    ["42501", "no tiene permisos"],
  ])("traduce el código «%s»", (code, text) => {
    expect(getWordErrorMessage({ code, message: "english" })).toContain(text);
  });
});
