import { Outlet } from "react-router-dom";

import Menu from "../components/menu/Menu";
import { privateNavigationItems } from "../data/navigation";
import { useMenuActions } from "../features/auth/useMenuActions";

import "./Principal.css";

/**
 * Estructura común de las páginas internas: menú fijo y contenido de la ruta.
 *
 * No comprueba si hay sesión: de eso se encarga `RequireAuth`, que la envuelve en `App.jsx`.
 */
function Principal() {
  const { error, onAction } = useMenuActions();

  return (
    <main className="layout">
      <Menu items={privateNavigationItems} isVisible error={error} onAction={onAction} />
      <section className="layout-content">
        <Outlet />
      </section>
    </main>
  );
}

export default Principal;
