import { useState } from "react";

import { closeSession } from "./authApi";
import { getAuthErrorMessage } from "./authErrors";

/**
 * Da a las páginas con menú la acción de «Salir» y su posible error.
 *
 * Al salir no hay que navegar: `onAuthStateChange` actualiza la sesión y cada página reacciona.
 *
 * @return {{error: string | null, onAction: (action: string) => Promise<void>}} Mensaje si no se
 *   ha podido salir y función que ejecuta la acción de un botón del menú.
 */
export function useMenuActions() {
  const [error, setError] = useState(null);

  /**
   * Ejecuta la acción de un botón del menú.
   *
   * @param {string} action Nombre de la acción; por ahora solo `"logout"`.
   */
  const onAction = async (action) => {
    if (action !== "logout") return;
    setError(null);

    try {
      await closeSession("local");
    } catch (err) {
      setError(`No se ha cerrado la sesión. ${getAuthErrorMessage(err)}`);
    }
  };

  return { error, onAction };
}
