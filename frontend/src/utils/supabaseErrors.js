const SESSION_MESSAGE = "Tu sesión ha caducado. Vuelve a iniciar sesión.";

const COMMON_MESSAGES = {
  // Código de Postgres: permiso denegado.
  42501: "Tu cuenta no tiene permisos para realizar esta acción.",
  // Códigos de la API de Supabase: sesión no válida o caducada.
  PGRST301: SESSION_MESSAGE,
  PGRST303: SESSION_MESSAGE,
};

/**
 * Traduce un error de Supabase a un mensaje para el usuario.
 *
 * @param {{code?: string, name?: string}} error Error devuelto por Supabase o por un `*Api.js`.
 * @param {Record<string, string>} [messages] Mensajes propios de la funcionalidad, por código.
 * @return {string} Mensaje en español; uno general si el error no se conoce.
 */
export function getSupabaseErrorMessage(error, messages = {}) {
  // Sin respuesta del servidor, las tablas dan un código vacío (no ausente) y Storage, este nombre.
  if (error?.code === "" || error?.name === "StorageUnknownError") {
    return "No se ha podido conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.";
  }

  return messages[error?.code]
    ?? COMMON_MESSAGES[error?.code]
    ?? "Ha ocurrido un error inesperado. Inténtalo de nuevo.";
}
