import { useState } from "react";
import { useAuth } from "../auth/useAuth";

import { publicNavigationItems, privateNavigationItems } from "../../data/navigation";

import Menu from "../../components/menu/Menu";

import "./Home.css";

/**
 * Página de inicio. Al pulsar el título se muestra u oculta el menú.
 */
function Home() {
  const [menuVisible, setMenuVisible] = useState(false);
  const { isAuthenticated, signOut } = useAuth();

  /**
   * Ejecuta la acción de un botón del menú.
   *
   * @param {string} action Nombre de la acción; por ahora solo `"logout"`.
   */
  const handleMenuAction = (action) => {
    if (action === "logout") signOut();
  };

  /**
   * Muestra u oculta el menú.
   */
  const toggleMenu = () => setMenuVisible((prev) => !prev);

  const items = isAuthenticated ? privateNavigationItems : publicNavigationItems;

  return (
    <div className="home">
      <h1 className="home-title" onClick={toggleMenu}>
        Esto solo es una página que dice que te quiero...
      </h1>

      <Menu items={items} isVisible={menuVisible} onAction={handleMenuAction}/>
    </div>
  );
}

export default Home;