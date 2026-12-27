import { describe, expect, it } from "vitest";

import { getAuthErrorMessage } from "./authErrors";

describe("getAuthErrorMessage", () => {
  it.each([
    ["invalid_credentials", "no son correctos"],
    ["email_address_invalid", "email válido"],
    ["over_email_send_rate_limit", "Espera"],
    ["over_request_rate_limit", "Espera"],
    ["weak_password", "débil"],
    ["same_password", "distinta"],
    ["session_expired", "caducado"],
    ["session_not_found", "caducado"],
  ])("traduce %s", (code, text) => {
    expect(getAuthErrorMessage({ code })).toContain(text);
  });

  it("distingue los fallos de conexión", () => {
    expect(getAuthErrorMessage({ name: "AuthRetryableFetchError" })).toContain("conexión");
  });

  it("explica que ya no hay sesión para cambiar la contraseña", () => {
    expect(getAuthErrorMessage({ name: "AuthSessionMissingError" })).toContain("caducado");
  });

  it("no muestra el texto original de un error desconocido", () => {
    const message = getAuthErrorMessage({ code: "otro", message: "Something failed" });

    expect(message).toContain("error inesperado");
    expect(message).not.toContain("Something");
  });
});
