import supabase from "../../services/supabaseClient";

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
