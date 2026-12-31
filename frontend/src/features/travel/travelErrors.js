import { getSupabaseErrorMessage } from "../../utils/supabaseErrors";

/** Código propio: el viaje que se edita se ha borrado desde otro sitio. */
export const TRAVEL_NOT_FOUND = "travel_not_found";

const MESSAGES = {
  [TRAVEL_NOT_FOUND]: "Este viaje ya no existe: se ha borrado desde otro sitio.",
};

/**
 * Traduce un error de los viajes o de sus fotos a un mensaje para el usuario.
 *
 * @param {{code?: string}} error Error devuelto por Supabase o por `travelsApi.js`.
 * @return {string} Mensaje en español; uno general si el error no se conoce.
 */
export function getTravelErrorMessage(error) {
  return getSupabaseErrorMessage(error, MESSAGES);
}
