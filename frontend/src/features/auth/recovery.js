const STORAGE_KEY = "proyectom-recuperacion-pendiente";

/**
 * Distingue los enlaces de los emails de Supabase de las rutas normales de la aplicación.
 *
 * Los dos llegan en el hash de la URL: `#access_token=...&type=recovery` si el enlace es válido y
 * `#error=...&error_code=...` si ha caducado o ya se usó. Las rutas empiezan por `#/`, pero
 * `HashRouter` añade esa barra a los enlaces, así que se admite con y sin ella.
 *
 * @param {string} hash Hash de la URL o ruta de `HashRouter`.
 * @return {"recovery" | "error" | null} Tipo de enlace, o `null` si es una ruta normal.
 */
export function classifyLink(hash) {
  const params = new URLSearchParams(hash.replace(/^#?\/?/, ""));

  if (params.has("error") || params.has("error_code") || params.has("error_description")) {
    return "error";
  }

  return params.has("access_token") && params.get("type") === "recovery" ? "recovery" : null;
}

/**
 * Decide si la sesión actual solo debe servir para elegir una contraseña nueva.
 *
 * Un enlace que falla no cierra la sesión que ya hubiera en el navegador. Por eso no basta con
 * que haya enlace y sesión: esa sesión puede ser una normal.
 *
 * @param {{hasSession: boolean, stored: boolean, link: string | null, linkFailed: boolean}} status
 *   Sesión, marca guardada, tipo de enlace con el que se abrió la web y si Supabase lo rechazó.
 * @return {boolean} `true` si hay un cambio de contraseña sin terminar.
 */
export function isRecoveryPending({ hasSession, stored, link, linkFailed }) {
  return hasSession && (stored || (link === "recovery" && !linkFailed));
}

/**
 * Decide qué se muestra antes de aplicar las rutas normales.
 *
 * Mientras Supabase procesa el enlace no se puede cambiar de ruta: el hash lleva los datos que
 * necesita para crear la sesión.
 *
 * @param {{loading: boolean, recoveryPending: boolean, pathname: string}} status Estado de la
 *   sesión y ruta actual.
 * @return {"wait" | "reset" | "invalid-link" | "route"} Esperar, ir a elegir contraseña, avisar de
 *   que el enlace no sirve o mostrar la ruta pedida.
 */
export function resolveGate({ loading, recoveryPending, pathname }) {
  const link = classifyLink(pathname);

  if (loading) return link || recoveryPending ? "wait" : "route";
  if (recoveryPending) return pathname === "/reset-password" ? "route" : "reset";

  return link ? "invalid-link" : "route";
}

/**
 * Lee la marca de recuperación pendiente.
 *
 * Está en `localStorage`, como la sesión de Supabase, para que valga al recargar y en otras
 * pestañas. Sin ella, la sesión del enlace no se distinguiría de una normal.
 *
 * @return {boolean} `true` si quedó un cambio de contraseña sin terminar.
 */
export function readRecoveryMark() {
  return localStorage.getItem(STORAGE_KEY) === "1";
}

/**
 * Guarda o borra la marca de recuperación pendiente.
 *
 * @param {boolean} pending Indica si hay un cambio de contraseña sin terminar.
 */
export function saveRecoveryMark(pending) {
  if (pending) localStorage.setItem(STORAGE_KEY, "1");
  else localStorage.removeItem(STORAGE_KEY);
}
