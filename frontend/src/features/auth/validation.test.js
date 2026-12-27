import { describe, expect, it } from "vitest";

import { validateEmail, validateLogin, validateNewPassword } from "./validation";

describe("validateEmail", () => {
  it("acepta un email, aunque tenga espacios alrededor", () => {
    expect(validateEmail(" persona@example.com ")).toBeNull();
  });

  it("rechaza un email vacío o mal escrito", () => {
    expect(validateEmail("  ")).toBe("Escribe tu email.");
    expect(validateEmail("persona@example")).toBe("Escribe un email válido.");
  });
});

describe("validateLogin", () => {
  it("indica qué falta", () => {
    expect(validateLogin("", "")).toBe("Escribe tu email.");
    expect(validateLogin("persona@example.com", "")).toBe("Escribe tu contraseña.");
  });

  it("acepta contraseñas antiguas más cortas que el mínimo actual", () => {
    expect(validateLogin("persona@example.com", "123456")).toBeNull();
  });
});

describe("validateNewPassword", () => {
  it("exige 8 caracteres", () => {
    expect(validateNewPassword("1234567", "1234567")).toContain("8 caracteres");
    expect(validateNewPassword("12345678", "12345678")).toBeNull();
  });

  it("exige que las dos coincidan", () => {
    expect(validateNewPassword("12345678", "12345679")).toContain("no coinciden");
  });
});
