import { describe, expect, it } from "vitest";

import { classifyLink, isRecoveryPending, resolveGate } from "./recovery";

const validLink = "access_token=abc&refresh_token=def&type=recovery";
const expiredLink = "error=access_denied&error_code=otp_expired&error_description=Email+link";

describe("classifyLink", () => {
  it("reconoce un enlace válido, como hash y como ruta", () => {
    expect(classifyLink(`#${validLink}`)).toBe("recovery");
    expect(classifyLink(`/${validLink}`)).toBe("recovery");
  });

  it("reconoce un enlace caducado, como hash y como ruta", () => {
    expect(classifyLink(`#${expiredLink}`)).toBe("error");
    expect(classifyLink(`/${expiredLink}`)).toBe("error");
  });

  it("no confunde las rutas normales con enlaces", () => {
    expect(classifyLink("")).toBeNull();
    expect(classifyLink("#/")).toBeNull();
    expect(classifyLink("#/recipes?error=1")).toBeNull();
  });

  it("ignora los enlaces que no son de recuperación", () => {
    expect(classifyLink("#access_token=abc&type=signup")).toBeNull();
  });
});

describe("isRecoveryPending", () => {
  const base = { hasSession: true, stored: false, link: null, linkFailed: false };

  it("está pendiente al abrir un enlace válido", () => {
    expect(isRecoveryPending({ ...base, link: "recovery" })).toBe(true);
  });

  it("sigue pendiente al recargar", () => {
    expect(isRecoveryPending({ ...base, stored: true })).toBe(true);
  });

  it("no afecta a una sesión normal", () => {
    expect(isRecoveryPending(base)).toBe(false);
  });

  it("no afecta a la sesión que ya había si el enlace falla", () => {
    expect(isRecoveryPending({ ...base, link: "recovery", linkFailed: true })).toBe(false);
  });

  it("termina si ya no hay sesión", () => {
    expect(isRecoveryPending({ ...base, hasSession: false, stored: true })).toBe(false);
  });
});

describe("resolveGate", () => {
  const base = { loading: false, recoveryPending: false, pathname: "/" };

  it("espera mientras se procesa un enlace", () => {
    expect(resolveGate({ ...base, loading: true, pathname: `/${validLink}` })).toBe("wait");
    expect(resolveGate({ ...base, loading: true, recoveryPending: true })).toBe("wait");
  });

  it("no hace esperar a las rutas normales", () => {
    expect(resolveGate({ ...base, loading: true })).toBe("route");
  });

  it("lleva a elegir contraseña desde cualquier página", () => {
    expect(resolveGate({ ...base, recoveryPending: true })).toBe("reset");
    expect(resolveGate({ ...base, recoveryPending: true, pathname: "/recipes" })).toBe("reset");
  });

  it("no redirige si ya se está eligiendo la contraseña", () => {
    const status = { ...base, recoveryPending: true, pathname: "/reset-password" };

    expect(resolveGate(status)).toBe("route");
  });

  it("deja ir al login cuando la recuperación ha terminado", () => {
    expect(resolveGate({ ...base, pathname: "/login" })).toBe("route");
  });

  it("avisa de un enlace caducado o que no ha creado sesión", () => {
    expect(resolveGate({ ...base, pathname: `/${expiredLink}` })).toBe("invalid-link");
    expect(resolveGate({ ...base, pathname: `/${validLink}` })).toBe("invalid-link");
  });
});
