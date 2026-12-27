import { beforeEach, describe, expect, it, vi } from "vitest";

import supabase from "../../services/supabaseClient";
import { deleteRecipe, fetchRecipes, saveRecipe } from "./recipesApi";

vi.mock("../../services/supabaseClient", () => ({
  default: { from: vi.fn(), storage: { from: vi.fn() } },
}));

const table = { select: vi.fn(), insert: vi.fn(), update: vi.fn(), delete: vi.fn() };
const eq = vi.fn();
const bucket = {
  upload: vi.fn(), getPublicUrl: vi.fn(), createSignedUrls: vi.fn(), remove: vi.fn(),
};
const base = "https://proyecto.supabase.co/storage/v1/object/public/recetas";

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
  bucket.getPublicUrl.mockReturnValue({ data: { publicUrl: `${base}/nueva.jpg` } });
  bucket.remove.mockResolvedValue({ error: null });
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("fetchRecipes", () => {
  it("convierte las etiquetas en array", async () => {
    table.select.mockResolvedValue({ data: [{ id: 1, etiquetas: "{cena,huevo}" }], error: null });

    expect(await fetchRecipes()).toEqual([
      { id: 1, etiquetas: ["cena", "huevo"], imagenUrl: null },
    ]);
  });

  it("añade un enlace temporal sin cambiar la URL guardada", async () => {
    const imagen = `${base}/a.jpg`;
    table.select.mockResolvedValue({ data: [{ id: 1, etiquetas: "{}", imagen }], error: null });
    bucket.createSignedUrls.mockResolvedValue({
      data: [{ path: "a.jpg", signedUrl: "https://firmada/a" }], error: null,
    });

    expect(await fetchRecipes()).toEqual([
      { id: 1, etiquetas: [], imagen, imagenUrl: "https://firmada/a" },
    ]);
    expect(supabase.storage.from).toHaveBeenCalledWith("recetas");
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

  it("al editar conserva la imagen y nunca guarda el enlace temporal", async () => {
    await saveRecipe(formData, {
      id: 7, imagen: `${base}/actual.jpg`, imagenUrl: "https://firmada/actual",
    });

    expect(table.update).toHaveBeenCalledWith({
      titulo: "Tortilla", etiquetas: "{cena,huevo}", imagen: `${base}/actual.jpg`,
    });
    expect(bucket.remove).not.toHaveBeenCalled();
    expect(eq).toHaveBeenCalledWith("id", 7);
    expect(table.insert).not.toHaveBeenCalled();
  });

  it("sube la imagen nueva y guarda su URL", async () => {
    const imagenFile = { name: "foto.jpg" };

    await saveRecipe({ ...formData, imagenFile }, null);

    expect(bucket.upload).toHaveBeenCalledWith(expect.stringMatching(/^\d+_foto\.jpg$/), imagenFile);
    expect(table.insert.mock.calls[0][0][0]).toEqual({
      titulo: "Tortilla", etiquetas: "{cena,huevo}", imagen: `${base}/nueva.jpg`,
    });
    expect(bucket.remove).not.toHaveBeenCalled();
  });

  it("al cambiar la imagen borra la anterior después de guardar", async () => {
    await saveRecipe(
      { ...formData, imagenFile: { name: "foto.jpg" } }, { id: 7, imagen: `${base}/actual.jpg` },
    );

    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith(["actual.jpg"]);
    expect(eq.mock.invocationCallOrder[0]).toBeLessThan(bucket.remove.mock.invocationCallOrder[0]);
  });

  it("si falla el guardado borra la imagen nueva y conserva la anterior", async () => {
    eq.mockResolvedValue({ error: new Error("sin permiso") });

    await expect(saveRecipe(
      { ...formData, imagenFile: { name: "foto.jpg" } }, { id: 7, imagen: `${base}/actual.jpg` },
    )).rejects.toThrow("sin permiso");
    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith(["nueva.jpg"]);
  });

  it("guarda la receta aunque no se pueda borrar la imagen anterior", async () => {
    bucket.remove.mockResolvedValue({ error: new Error("fallo") });

    await expect(saveRecipe(
      { ...formData, imagenFile: { name: "foto.jpg" } }, { id: 7, imagen: `${base}/actual.jpg` },
    )).resolves.toBeUndefined();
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
    await deleteRecipe({ id: 7, imagen: null });

    expect(eq).toHaveBeenCalledWith("id", 7);
    expect(bucket.remove).not.toHaveBeenCalled();
  });

  it("borra también su imagen", async () => {
    await deleteRecipe({ id: 7, imagen: `${base}/actual.jpg` });

    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith(["actual.jpg"]);
  });

  it("no falla si la imagen no se puede borrar", async () => {
    bucket.remove.mockRejectedValue(new Error("sin red"));

    await expect(deleteRecipe({ id: 7, imagen: `${base}/actual.jpg` })).resolves.toBeUndefined();
  });

  it("lanza el error de Supabase", async () => {
    eq.mockResolvedValue({ error: new Error("sin permiso") });

    await expect(deleteRecipe({ id: 7, imagen: `${base}/actual.jpg` })).rejects.toThrow("sin permiso");
    expect(bucket.remove).not.toHaveBeenCalled();
  });
});
