import { beforeEach, describe, expect, it, vi } from "vitest";

import supabase from "../../services/supabaseClient";
import { deleteRecipe, fetchRecipes, saveRecipe } from "./recipesApi";

vi.mock("../../services/supabaseClient", () => ({
  default: { from: vi.fn(), storage: { from: vi.fn() } },
}));

const table = { select: vi.fn(), insert: vi.fn(), update: vi.fn(), delete: vi.fn() };
const eq = vi.fn();
const bucket = { upload: vi.fn(), getPublicUrl: vi.fn() };

const formData = { titulo: "Tortilla", etiquetas: ["cena", "huevo"], imagenFile: null };

beforeEach(() => {
  vi.resetAllMocks();
  supabase.from.mockReturnValue(table);
  supabase.storage.from.mockReturnValue(bucket);
  table.insert.mockResolvedValue({ error: null });
  table.update.mockReturnValue({ eq });
  table.delete.mockReturnValue({ eq });
  eq.mockResolvedValue({ error: null });
  bucket.upload.mockResolvedValue({ error: null });
  bucket.getPublicUrl.mockReturnValue({ data: { publicUrl: "https://img/nueva.jpg" } });
});

describe("fetchRecipes", () => {
  it("convierte las etiquetas en array", async () => {
    table.select.mockResolvedValue({ data: [{ id: 1, etiquetas: "{cena,huevo}" }], error: null });

    expect(await fetchRecipes()).toEqual([{ id: 1, etiquetas: ["cena", "huevo"] }]);
  });

  it("lanza el error de Supabase", async () => {
    table.select.mockResolvedValue({ data: null, error: new Error("sin permiso") });

    await expect(fetchRecipes()).rejects.toThrow("sin permiso");
  });
});

describe("saveRecipe", () => {
  it("crea una receta sin imagen", async () => {
    await saveRecipe(formData, null);

    expect(table.insert).toHaveBeenCalledWith([
      { titulo: "Tortilla", etiquetas: "{cena,huevo}", imagen: null },
    ]);
    expect(bucket.upload).not.toHaveBeenCalled();
  });

  it("al editar conserva la imagen si no se elige otra", async () => {
    await saveRecipe(formData, { id: 7, imagen: "https://img/actual.jpg" });

    expect(table.update).toHaveBeenCalledWith({
      titulo: "Tortilla", etiquetas: "{cena,huevo}", imagen: "https://img/actual.jpg",
    });
    expect(eq).toHaveBeenCalledWith("id", 7);
    expect(table.insert).not.toHaveBeenCalled();
  });

  it("sube la imagen nueva y guarda su URL", async () => {
    const imagenFile = { name: "foto.jpg" };

    await saveRecipe({ ...formData, imagenFile }, null);

    expect(bucket.upload).toHaveBeenCalledWith(expect.stringMatching(/^\d+_foto\.jpg$/), imagenFile);
    expect(table.insert.mock.calls[0][0][0]).toEqual({
      titulo: "Tortilla", etiquetas: "{cena,huevo}", imagen: "https://img/nueva.jpg",
    });
  });

  it("no guarda la receta si falla la subida", async () => {
    bucket.upload.mockResolvedValue({ error: new Error("archivo demasiado grande") });

    await expect(saveRecipe({ ...formData, imagenFile: { name: "foto.jpg" } }, null))
      .rejects.toThrow("archivo demasiado grande");
    expect(table.insert).not.toHaveBeenCalled();
  });
});

describe("deleteRecipe", () => {
  it("borra solo la receta indicada", async () => {
    await deleteRecipe(7);

    expect(eq).toHaveBeenCalledWith("id", 7);
  });

  it("lanza el error de Supabase", async () => {
    eq.mockResolvedValue({ error: new Error("sin permiso") });

    await expect(deleteRecipe(7)).rejects.toThrow("sin permiso");
  });
});
