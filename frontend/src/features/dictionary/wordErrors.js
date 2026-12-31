import { getSupabaseErrorMessage } from "../../utils/supabaseErrors";

import { DUPLICATE_MESSAGE } from "./words";

/** Código propio: la palabra que se edita se ha borrado desde otro sitio. */
export const WORD_NOT_FOUND = "word_not_found";

const MESSAGES = {
  [WORD_NOT_FOUND]: "Esta palabra ya no existe: se ha borrado desde otro sitio.",
  // Código de Postgres: valor repetido.
  23505: DUPLICATE_MESSAGE,
};

/**
 * Traduce un error de la tabla `Palabras` a un mensaje para el usuario.
 *
 * @param {{code?: string}} error Error devuelto por Supabase o por `wordsApi.js`.
 * @return {string} Mensaje en español; uno general si el error no se conoce.
 */
export function getWordErrorMessage(error) {
  return getSupabaseErrorMessage(error, MESSAGES);
}
