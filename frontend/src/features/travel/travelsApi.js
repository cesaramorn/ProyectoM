import supabase from "../../services/supabaseClient";

/**
 * Obtiene todos los viajes, sin un orden garantizado.
 *
 * @return {Promise<object[]>} Filas de la tabla `Viajes`.
 * @throws {Error} Si la consulta a Supabase falla.
 */
export async function fetchTravels() {
  const { data, error } = await supabase
    .from("Viajes")
    .select("*");

  if (error) throw error;

  return data;
}
