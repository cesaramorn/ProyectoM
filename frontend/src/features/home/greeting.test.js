import { describe, expect, it } from "vitest";

import { getGreeting } from "./greeting";

describe("getGreeting", () => {
  it("saluda por su nombre", () => {
    expect(getGreeting({ user_metadata: { nombre: "Ana" } })).toBe("Hola, Ana");
  });

  it("saluda sin nombre si la cuenta no lo tiene", () => {
    expect(getGreeting({ user_metadata: { nombre: " " } })).toBe("Hola de nuevo");
    expect(getGreeting({})).toBe("Hola de nuevo");
  });

  it("no saluda sin sesión", () => {
    expect(getGreeting(null)).toBeNull();
  });
});
