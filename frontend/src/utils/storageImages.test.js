import { beforeEach, describe, expect, it, vi } from "vitest";

import { addImageUrls, getImageUrls, getStoragePath } from "./storageImages";

const base = "https://proyecto.supabase.co/storage/v1/object/public";

describe("getStoragePath", () => {
  it("obtiene la ruta de una URL del bucket", () => {
    expect(getStoragePath(`${base}/recetas/123_foto.jpg`, "recetas")).toBe("123_foto.jpg");
  });

  it("descodifica espacios y tildes, y descarta los parámetros", () => {
    expect(getStoragePath(`${base}/viajes/2024/mi%20foto%C3%A1.jpg?t=1`, "viajes"))
      .toBe("2024/mi fotoá.jpg");
  });

  it("no falla si el nombre tiene un % sin codificar", () => {
    expect(getStoragePath(`${base}/recetas/100%.jpg`, "recetas")).toBe("100%.jpg");
  });

  it.each([
    ["de otro bucket", `${base}/viajes/foto.jpg`],
    ["externa", "https://otra-web.com/foto.jpg"],
    ["incrustada", "data:image/svg+xml,abc"],
    ["vacía", ""],
    ["nula", null],
  ])("devuelve null con una imagen %s", (_, url) => {
    expect(getStoragePath(url, "recetas")).toBeNull();
  });
});

describe("getImageUrls", () => {
  it("conserva el orden y mezcla imágenes del bucket, ajenas y sin enlace", async () => {
    // La respuesta llega en otro orden y sin una de las fotos.
    const sign = vi.fn().mockResolvedValue({
      data: [
        { path: "b.jpg", signedUrl: "https://firmada/b" },
        { path: "a.jpg", signedUrl: "https://firmada/a" },
      ],
      error: null,
    });
    const images = [
      `${base}/viajes/a.jpg`,
      "data:image/svg+xml,abc",
      `${base}/viajes/c.jpg`,
      `${base}/viajes/b.jpg`,
    ];

    expect(await getImageUrls(images, "viajes", sign))
      .toEqual(["https://firmada/a", "data:image/svg+xml,abc", null, "https://firmada/b"]);
  });
});

describe("addImageUrls", () => {
  const sign = vi.fn();

  beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("añade el enlace temporal y conserva la URL guardada", async () => {
    const imagen = `${base}/recetas/a.jpg`;
    sign.mockResolvedValue({ data: [{ path: "a.jpg", signedUrl: "https://firmada/a" }], error: null });

    expect(await addImageUrls([{ id: 1, imagen }], "recetas", sign))
      .toEqual([{ id: 1, imagen, imagenUrl: "https://firmada/a" }]);
  });

  it("pide todos los enlaces de una vez y sin repetir", async () => {
    sign.mockResolvedValue({ data: [], error: null });
    const imagen = `${base}/recetas/a.jpg`;

    await addImageUrls([{ imagen }, { imagen }, { imagen: `${base}/recetas/b.jpg` }], "recetas", sign);

    expect(sign).toHaveBeenCalledExactlyOnceWith(["a.jpg", "b.jpg"]);
  });

  it("no pide enlaces para imágenes ajenas o filas sin imagen", async () => {
    const rows = [{ imagen: "https://otra-web.com/foto.jpg" }, { imagen: null }, { imagen: "" }];

    const result = await addImageUrls(rows, "recetas", sign);

    expect(result.map((r) => r.imagenUrl)).toEqual(["https://otra-web.com/foto.jpg", null, null]);
    expect(sign).not.toHaveBeenCalled();
  });

  it("deja sin foto solo la fila cuyo archivo no existe", async () => {
    sign.mockResolvedValue({
      data: [
        { path: "a.jpg", signedUrl: "https://firmada/a" },
        { path: "b.jpg", signedUrl: null, error: "Object not found" },
      ],
      error: null,
    });

    const result = await addImageUrls(
      [{ imagen: `${base}/recetas/a.jpg` }, { imagen: `${base}/recetas/b.jpg` }], "recetas", sign,
    );

    expect(result.map((r) => r.imagenUrl)).toEqual(["https://firmada/a", null]);
  });

  it.each([
    ["devuelve un error", () => sign.mockResolvedValue({ data: null, error: new Error("fallo") })],
    ["lanza una excepción", () => sign.mockRejectedValue(new Error("sin red"))],
  ])("devuelve las filas sin foto si la firma %s", async (_, prepare) => {
    prepare();

    const result = await addImageUrls([{ id: 1, imagen: `${base}/recetas/a.jpg` }], "recetas", sign);

    expect(result).toEqual([{ id: 1, imagen: `${base}/recetas/a.jpg`, imagenUrl: null }]);
  });
});
