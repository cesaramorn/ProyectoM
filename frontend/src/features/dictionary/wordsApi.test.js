import { beforeEach, describe, expect, it, vi } from "vitest";

import supabase from "../../services/supabaseClient";
import { WORD_NOT_FOUND } from "./wordErrors";
import { deleteWord, fetchWords, saveWord } from "./wordsApi";

vi.mock("../../services/supabaseClient", () => ({ default: { from: vi.fn() } }));

const table = { select: vi.fn(), insert: vi.fn(), update: vi.fn(), delete: vi.fn() };
const updateEq = vi.fn();
const updateSelect = vi.fn();
const deleteEq = vi.fn();
const fields = { palabra: "Croquetear", definicion: "Rodar por la cama.", autor: "Mónica" };

beforeEach(() => {
  vi.resetAllMocks();
  supabase.from.mockReturnValue(table);
  table.insert.mockResolvedValue({ error: null });
  table.update.mockReturnValue({ eq: updateEq });
  table.delete.mockReturnValue({ eq: deleteEq });
  updateEq.mockReturnValue({ select: updateSelect });
  updateSelect.mockResolvedValue({ data: [{ id: "7" }], error: null });
  deleteEq.mockResolvedValue({ error: null });
});

describe("fetchWords", () => {
  it("devuelve las filas", async () => {
    table.select.mockResolvedValue({ data: [fields], error: null });

    expect(await fetchWords()).toEqual([fields]);
  });

  it("lanza el error de Supabase", async () => {
    table.select.mockResolvedValue({ data: null, error: new Error("sin permiso") });

    await expect(fetchWords()).rejects.toThrow("sin permiso");
  });
});

describe("saveWord", () => {
  it("sin id crea una palabra", async () => {
    await saveWord(fields);

    expect(table.insert).toHaveBeenCalledExactlyOnceWith([fields]);
    expect(table.update).not.toHaveBeenCalled();
  });

  it("con id actualiza solo esa palabra", async () => {
    await saveWord(fields, "7");

    expect(table.update).toHaveBeenCalledExactlyOnceWith(fields);
    expect(updateEq).toHaveBeenCalledWith("id", "7");
    expect(table.insert).not.toHaveBeenCalled();
  });

  it("avisa si la palabra que se edita ya no existe", async () => {
    updateSelect.mockResolvedValue({ data: [], error: null });

    await expect(saveWord(fields, "7")).rejects.toMatchObject({ code: WORD_NOT_FOUND });
  });

  it("lanza el error de Supabase al crear y al editar", async () => {
    table.insert.mockResolvedValue({ error: new Error("fallo al crear") });
    updateSelect.mockResolvedValue({ data: null, error: new Error("fallo al editar") });

    await expect(saveWord(fields)).rejects.toThrow("fallo al crear");
    await expect(saveWord(fields, "7")).rejects.toThrow("fallo al editar");
  });
});

describe("deleteWord", () => {
  it("borra solo la palabra indicada", async () => {
    await deleteWord("7");

    expect(deleteEq).toHaveBeenCalledExactlyOnceWith("id", "7");
  });

  it("lanza el error de Supabase", async () => {
    deleteEq.mockResolvedValue({ error: new Error("sin permiso") });

    await expect(deleteWord("7")).rejects.toThrow("sin permiso");
  });
});
