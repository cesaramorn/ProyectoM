import supabase from "../../services/supabaseClient";
import { addImageUrls } from "../../utils/storageImages";

// Suficiente para tener la página abierta un buen rato; al recargar se piden otros.
const IMAGE_URL_SECONDS = 8 * 60 * 60;

/**
 * Obtiene todos los viajes, sin un orden garantizado y con un enlace temporal a su foto.
 *
 * @return {Promise<object[]>} Filas de la tabla `Viajes`, con `imagenUrl`.
 * @throws {Error} Si la consulta a Supabase falla.
 */
export async function fetchTravels() {
  const { data, error } = await supabase
    .from("Viajes")
    .select("*");

  if (error) throw error;

  return addImageUrls(data, "viajes", (paths) =>
    supabase.storage.from("viajes").createSignedUrls(paths, IMAGE_URL_SECONDS)
  );
}
