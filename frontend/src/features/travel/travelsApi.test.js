import { beforeEach, describe, expect, it, vi } from "vitest";

import supabase from "../../services/supabaseClient";
import { TRAVEL_NOT_FOUND } from "./travelErrors";
import { deleteTravel, fetchTravels, saveTravel } from "./travelsApi";

vi.mock("../../services/supabaseClient", () => ({
  default: { from: vi.fn(), storage: { from: vi.fn() } },
}));

const base = "https://proyecto.supabase.co/storage/v1/object/public/viajes";
const a = `${base}/a.jpg`;
const b = `${base}/b.jpg`;

const query = {
  select: vi.fn(), insert: vi.fn(), update: vi.fn(), delete: vi.fn(), eq: vi.fn(),
};
const bucket = {
  createSignedUrls: vi.fn(), upload: vi.fn(), getPublicUrl: vi.fn(), remove: vi.fn(),
};

const fields = { nombre: "Villa", mes: "marzo", anio: "2024", descripcion: "Texto" };
const current = { id: 7, imagenes: [a, b] };

/**
 * Obtiene los nombres de los archivos subidos, que son aleatorios.
 *
 * @return {string[]} Rutas, en el orden de subida.
 */
const getUploadedPaths = () => bucket.upload.mock.calls.map(([path]) => path);

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  supabase.from.mockReturnValue(query);
  supabase.storage.from.mockReturnValue(bucket);
  query.insert.mockReturnValue(query);
  query.update.mockReturnValue(query);
  query.delete.mockReturnValue(query);
  query.eq.mockReturnValue(query);
  query.select.mockResolvedValue({ data: [{ id: 7 }], error: null });
  bucket.upload.mockResolvedValue({ error: null });
  bucket.remove.mockResolvedValue({ error: null });
  bucket.getPublicUrl.mockImplementation((path) => ({ data: { publicUrl: `${base}/${path}` } }));
});

describe("fetchTravels", () => {
  it("añade un enlace temporal a cada foto, en su orden y con una sola petición", async () => {
    query.select.mockResolvedValue({
      data: [{ id: 1, imagenes: [b, a] }, { id: 2, imagenes: ["data:image/svg+xml,x"] }], error: null,
    });
    bucket.createSignedUrls.mockResolvedValue({
      data: [{ path: "a.jpg", signedUrl: "firmada-a" }, { path: "b.jpg", signedUrl: "firmada-b" }],
      error: null,
    });

    const travels = await fetchTravels();

    expect(travels.map((t) => t.fotos)).toEqual([
      [{ imagen: b, imagenUrl: "firmada-b" }, { imagen: a, imagenUrl: "firmada-a" }],
      [{ imagen: "data:image/svg+xml,x", imagenUrl: "data:image/svg+xml,x" }],
    ]);
    expect(supabase.storage.from).toHaveBeenCalledExactlyOnceWith("viajes");
  });

  it("devuelve los viajes aunque no se puedan obtener las fotos", async () => {
    query.select.mockResolvedValue({ data: [{ id: 1, imagenes: [a] }], error: null });
    bucket.createSignedUrls.mockResolvedValue({ data: null, error: new Error("fallo") });

    expect((await fetchTravels())[0].fotos).toEqual([{ imagen: a, imagenUrl: null }]);
  });

  it("lanza el error de Supabase", async () => {
    query.select.mockResolvedValue({ data: null, error: new Error("sin permiso") });

    await expect(fetchTravels()).rejects.toThrow("sin permiso");
  });
});

describe("saveTravel", () => {
  it("crea un viaje con sus fotos en orden y no borra nada", async () => {
    await saveTravel(fields, [{ file: "uno" }, { file: "dos" }], null);

    const paths = getUploadedPaths();
    expect(new Set(paths).size).toBe(2);
    expect(bucket.upload.mock.calls.map(([, file]) => file)).toEqual(["uno", "dos"]);
    expect(query.insert).toHaveBeenCalledWith([{
      nombre: "Villa",
      fecha: "marzo de 2024",
      descripcion: "Texto",
      imagenes: paths.map((path) => `${base}/${path}`),
    }]);
    expect(bucket.remove).not.toHaveBeenCalled();
  });

  it("al editar respeta el orden, mezcla fotos nuevas y borra solo las quitadas", async () => {
    await saveTravel(fields, [{ file: "nueva" }, { imagen: b }], current);

    const [path] = getUploadedPaths();
    expect(query.update.mock.calls[0][0].imagenes).toEqual([`${base}/${path}`, b]);
    expect(query.eq).toHaveBeenCalledWith("id", 7);
    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith(["a.jpg"]);
  });

  it("si solo cambian el orden o los datos, no sube ni borra archivos", async () => {
    await saveTravel(fields, [{ imagen: b }, { imagen: a }], current);

    expect(query.update.mock.calls[0][0].imagenes).toEqual([b, a]);
    expect(bucket.upload).not.toHaveBeenCalled();
    expect(bucket.remove).not.toHaveBeenCalled();
  });

  it("si falla una subida no guarda y borra las anteriores", async () => {
    bucket.upload
      .mockResolvedValueOnce({ error: null })
      .mockResolvedValueOnce({ error: new Error("subida") });

    await expect(saveTravel(fields, [{ imagen: a }, { file: "1" }, { file: "2" }], current))
      .rejects.toThrow("subida");

    expect(query.update).not.toHaveBeenCalled();
    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith([getUploadedPaths()[0]]);
  });

  it("si Supabase rechaza el guardado borra solo las recién subidas", async () => {
    query.select.mockResolvedValue({ data: null, error: { code: "42501" } });

    await expect(saveTravel(fields, [{ file: "1" }], current)).rejects.toEqual({ code: "42501" });

    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith(getUploadedPaths());
  });

  it("si se pierde la conexión al guardar no borra nada", async () => {
    query.select.mockResolvedValue({ data: null, error: { code: "" } });

    await expect(saveTravel(fields, [{ file: "1" }], current)).rejects.toEqual({ code: "" });

    expect(bucket.remove).not.toHaveBeenCalled();
  });

  it("si el viaje ya no existe lo indica y borra las recién subidas", async () => {
    query.select.mockResolvedValue({ data: [], error: null });

    await expect(saveTravel(fields, [{ file: "1" }], current))
      .rejects.toMatchObject({ code: TRAVEL_NOT_FOUND });

    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith(getUploadedPaths());
  });

  it("da el guardado por bueno aunque no se pueda borrar una foto quitada", async () => {
    bucket.remove.mockResolvedValue({ error: new Error("fallo") });

    await expect(saveTravel(fields, [{ imagen: a }], current)).resolves.toBeUndefined();
  });
});

describe("deleteTravel", () => {
  it("borra el viaje y las fotos que tenía guardadas", async () => {
    query.select.mockResolvedValue({ data: [{ imagenes: [a, "https://otra-web.com/x.jpg", b] }], error: null });

    await deleteTravel(7);

    expect(query.eq).toHaveBeenCalledWith("id", 7);
    expect(bucket.remove).toHaveBeenCalledExactlyOnceWith(["a.jpg", "b.jpg"]);
  });

  it("no da error si el viaje ya no existía", async () => {
    query.select.mockResolvedValue({ data: [], error: null });

    await deleteTravel(7);

    expect(bucket.remove).not.toHaveBeenCalled();
  });

  it("si falla conserva las fotos", async () => {
    query.select.mockResolvedValue({ data: null, error: new Error("fallo") });

    await expect(deleteTravel(7)).rejects.toThrow("fallo");
    expect(bucket.remove).not.toHaveBeenCalled();
  });

  it("da el borrado por bueno aunque no se puedan borrar las fotos", async () => {
    query.select.mockResolvedValue({ data: [{ imagenes: [a] }], error: null });
    bucket.remove.mockRejectedValue(new Error("sin red"));

    await expect(deleteTravel(7)).resolves.toBeUndefined();
  });
});
