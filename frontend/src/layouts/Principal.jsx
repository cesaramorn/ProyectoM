import { Outlet } from "react-router-dom";

import Menu from "../components/menu/Menu";
import { privateNavigationItems } from "../data/navigation";
import { useAuth } from "../features/auth/useAuth";

import "./Principal.css";

/**
 * Estructura común de las páginas internas: menú fijo y contenido de la ruta.
 *
 * No comprueba si hay sesión: de eso se encarga `RequireAuth`, que la envuelve en `App.jsx`.
 */
function Principal() {

  const { signOut } = useAuth();
  /**
   * Ejecuta la acción de un botón del menú.
   *
   * @param {string} action Nombre de la acción; por ahora solo `"logout"`.
   */
  const handleMenuAction = (action) => {
    if (action === "logout") signOut();
  };

  return (
    <main className="layout">
      <Menu items={privateNavigationItems} isVisible onAction={handleMenuAction}/>
      <section className="layout-content">
        <Outlet />
      </section>
    </main>
  );
}

export default Principal;