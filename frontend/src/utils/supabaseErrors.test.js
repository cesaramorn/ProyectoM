import { describe, expect, it } from "vitest";

import { getSupabaseErrorMessage } from "./supabaseErrors";

describe("getSupabaseErrorMessage", () => {
  it.each([
    [{ code: "42501" }, "no tiene permisos"],
    [{ code: "PGRST301" }, "Vuelve a iniciar sesión"],
    [{ code: "PGRST303" }, "Vuelve a iniciar sesión"],
    [{ code: "" }, "conexión"],
    [{ name: "StorageUnknownError" }, "conexión"],
  ])("traduce %o", (error, text) => {
    expect(getSupabaseErrorMessage(error)).toContain(text);
  });

  it("da prioridad a los mensajes de la funcionalidad", () => {
    expect(getSupabaseErrorMessage({ code: "42501" }, { 42501: "Propio" })).toBe("Propio");
  });

  it.each([[{ code: "99999" }], [new Error("english")], [undefined]])(
    "da un mensaje general si no lo conoce",
    (error) => {
      expect(getSupabaseErrorMessage(error))
        .toBe("Ha ocurrido un error inesperado. Inténtalo de nuevo.");
    },
  );
});
