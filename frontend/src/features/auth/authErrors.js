const CONNECTION_MESSAGE =
  "No se ha podido conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.";
const EXPIRED_MESSAGE = "El enlace ha caducado. Cancela y pide otro.";

const MESSAGES = {
  invalid_credentials: "El email o la contraseña no son correctos.",
  email_address_invalid: "Escribe un email válido.",
  over_email_send_rate_limit: "Has pedido varios enlaces seguidos. Espera un poco e inténtalo de nuevo.",
  over_request_rate_limit: "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
  weak_password: "Esa contraseña es demasiado débil. Prueba con una más larga o menos común.",
  same_password: "La contraseña nueva debe ser distinta de la anterior.",
  session_expired: EXPIRED_MESSAGE,
  session_not_found: EXPIRED_MESSAGE,
};

/**
 * Traduce un error de Supabase Auth a un mensaje para el usuario.
 *
 * Se basa en `code` y `name`, que son estables, y no en `message`, que está en inglés y puede
 * cambiar entre versiones.
 *
 * @param {{code?: string, name?: string}} error Error devuelto por Supabase.
 * @return {string} Mensaje en español; uno general si el error no se conoce.
 */
export function getAuthErrorMessage(error) {
  if (error?.name === "AuthRetryableFetchError") return CONNECTION_MESSAGE;
  if (error?.name === "AuthSessionMissingError") return EXPIRED_MESSAGE;

  return MESSAGES[error?.code] ?? "Ha ocurrido un error inesperado. Inténtalo de nuevo.";
}
