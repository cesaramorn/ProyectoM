import { beforeEach, describe, expect, it, vi } from "vitest";

import supabase from "../../services/supabaseClient";
import { fetchTravels } from "./travelsApi";

vi.mock("../../services/supabaseClient", () => ({
  default: { from: vi.fn(), storage: { from: vi.fn() } },
}));

const imagen = "https://proyecto.supabase.co/storage/v1/object/public/viajes/a.jpg";
const table = { select: vi.fn() };
const bucket = { createSignedUrls: vi.fn() };

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  supabase.from.mockReturnValue(table);
  supabase.storage.from.mockReturnValue(bucket);
  table.select.mockResolvedValue({ data: [{ id: 1, imagen }], error: null });
});

describe("fetchTravels", () => {
  it("añade un enlace temporal a la foto", async () => {
    bucket.createSignedUrls.mockResolvedValue({
      data: [{ path: "a.jpg", signedUrl: "https://firmada/a" }], error: null,
    });

    expect(await fetchTravels()).toEqual([{ id: 1, imagen, imagenUrl: "https://firmada/a" }]);
    expect(supabase.storage.from).toHaveBeenCalledWith("viajes");
  });

  it("devuelve los viajes aunque no se puedan obtener las fotos", async () => {
    bucket.createSignedUrls.mockResolvedValue({ data: null, error: new Error("fallo") });

    expect(await fetchTravels()).toEqual([{ id: 1, imagen, imagenUrl: null }]);
  });

  it("lanza el error de Supabase", async () => {
    table.select.mockResolvedValue({ data: null, error: new Error("sin permiso") });

    await expect(fetchTravels()).rejects.toThrow("sin permiso");
  });
});
