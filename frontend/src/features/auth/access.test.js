import { describe, expect, it } from "vitest";

import { getReturnPath, resolveAccess } from "./access";

describe("resolveAccess", () => {
  it("espera mientras se recupera la sesión", () => {
    expect(resolveAccess({ loading: true, isAuthenticated: false })).toBe("wait");
  });

  it("pide iniciar sesión si no la hay", () => {
    expect(resolveAccess({ loading: false, isAuthenticated: false })).toBe("login");
  });

  it("muestra la página si hay sesión", () => {
    expect(resolveAccess({ loading: false, isAuthenticated: true })).toBe("allow");
  });
});

describe("getReturnPath", () => {
  it("vuelve a la página solicitada", () => {
    expect(getReturnPath({ from: "/recipes" })).toBe("/recipes");
  });

  it("va al inicio si se abrió el login directamente", () => {
    expect(getReturnPath(null)).toBe("/");
  });
});
