/**
 * Decide qué hacer cuando se abre una página interna.
 *
 * Mientras se recupera la sesión guardada hay que esperar: si no, al recargar se mostraría el
 * login a quien ya ha entrado.
 *
 * @param {{loading: boolean, isAuthenticated: boolean}} auth Estado de la sesión.
 * @return {"wait" | "login" | "allow"} Esperar, pedir inicio de sesión o mostrar la página.
 */
export function resolveAccess({ loading, isAuthenticated }) {
  if (isAuthenticated) return "allow";

  return loading ? "wait" : "login";
}

/**
 * Obtiene la página a la que ir después de iniciar sesión.
 *
 * @param {{from?: string} | null} state Estado de navegación que deja `RequireAuth`.
 * @return {string} Ruta solicitada, o la página de inicio si se abrió el login directamente.
 */
export function getReturnPath(state) {
  return state?.from ?? "/";
}
