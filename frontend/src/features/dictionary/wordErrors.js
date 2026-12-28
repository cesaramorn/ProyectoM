import { DUPLICATE_MESSAGE } from "./words";

/** Código propio: la palabra que se edita se ha borrado desde otro sitio. */
export const WORD_NOT_FOUND = "word_not_found";

const SESSION_MESSAGE = "Tu sesión ha caducado. Vuelve a iniciar sesión.";

const MESSAGES = {
  [WORD_NOT_FOUND]: "Esta palabra ya no existe: se ha borrado desde otro sitio.",
  // Códigos de Postgres: valor repetido y permiso denegado.
  23505: DUPLICATE_MESSAGE,
  42501: "Tu cuenta no tiene permisos para realizar esta acción.",
  // Códigos de la API de Supabase: sesión no válida o caducada.
  PGRST301: SESSION_MESSAGE,
  PGRST303: SESSION_MESSAGE,
};

/**
 * Traduce un error de la tabla `Palabras` a un mensaje para el usuario.
 *
 * PENDIENTE: hacerlo común en `src/utils/` cuando se revisen Recetas y Viajes. Moverlo, no copiarlo.
 *
 * @param {{code?: string}} error Error devuelto por Supabase o por `wordsApi.js`.
 * @return {string} Mensaje en español; uno general si el error no se conoce.
 */
export function getWordErrorMessage(error) {
  // Sin respuesta del servidor, Supabase devuelve un código vacío, no uno ausente.
  if (error?.code === "") {
    return "No se ha podido conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.";
  }

  return MESSAGES[error?.code] ?? "Ha ocurrido un error inesperado. Inténtalo de nuevo.";
}
