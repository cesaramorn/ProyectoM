import { beforeEach, describe, expect, it, vi } from "vitest";

import supabase from "../../services/supabaseClient";
import { closeSession, signIn, updatePassword } from "./authApi";

vi.mock("../../services/supabaseClient", () => ({
  default: { auth: { signInWithPassword: vi.fn(), signOut: vi.fn(), updateUser: vi.fn() } },
}));

beforeEach(() => {
  vi.resetAllMocks();
});

describe("closeSession", () => {
  it.each(["local", "global"])("cierra la sesión con alcance %s", async (scope) => {
    supabase.auth.signOut.mockResolvedValue({ error: null });

    await closeSession(scope);

    expect(supabase.auth.signOut).toHaveBeenCalledWith({ scope });
  });

  it("lanza el error si no se puede cerrar", async () => {
    const error = new Error("sin conexión");
    supabase.auth.signOut.mockResolvedValue({ error });

    await expect(closeSession("local")).rejects.toBe(error);
  });
});

describe("signIn y updatePassword", () => {
  it("lanzan el error original, para poder traducir su código", async () => {
    const error = { code: "invalid_credentials" };
    supabase.auth.signInWithPassword.mockResolvedValue({ error });
    supabase.auth.updateUser.mockResolvedValue({ error });

    await expect(signIn("persona@example.com", "x")).rejects.toBe(error);
    await expect(updatePassword("x")).rejects.toBe(error);
  });
});
