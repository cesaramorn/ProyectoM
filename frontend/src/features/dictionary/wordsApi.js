import supabase from "../../services/supabaseClient";

import { WORD_NOT_FOUND } from "./wordErrors";

/**
 * Obtiene todas las palabras del diccionario, sin un orden garantizado.
 *
 * @return {Promise<object[]>} Filas de la tabla `Palabras`.
 * @throws {Error} Si la consulta a Supabase falla.
 */
export async function fetchWords() {
  const { data, error } = await supabase
    .from("Palabras")
    .select("*");

  if (error) throw error;

  return data;
}

/**
 * Crea una palabra o actualiza la que se está editando.
 *
 * @param {{palabra: string, definicion: string, autor: string}} fields Datos ya validados.
 * @param {string} [id] Id de la palabra que se edita; sin él, se crea una nueva.
 * @throws {Error} Si el guardado falla, o con el código `WORD_NOT_FOUND` si la palabra ya no existe:
 *   Supabase no da error al actualizar una fila que no está, así que se pide de vuelta.
 */
export async function saveWord(fields, id) {
  if (!id) {
    const { error } = await supabase.from("Palabras").insert([fields]);

    if (error) throw error;
    return;
  }

  const { data, error } = await supabase
    .from("Palabras")
    .update(fields)
    .eq("id", id)
    .select("id");

  if (error) throw error;
  if (data.length === 0) {
    throw Object.assign(new Error("La palabra ya no existe"), { code: WORD_NOT_FOUND });
  }
}

/**
 * Elimina una palabra. Si ya no existía no da error, porque el resultado es el mismo.
 *
 * @param {string} id Id de la palabra.
 * @throws {Error} Si el borrado falla.
 */
export async function deleteWord(id) {
  const { error } = await supabase
    .from("Palabras")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
