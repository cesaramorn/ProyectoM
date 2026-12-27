import { useState } from "react";
import { AiFillHeart } from "react-icons/ai";

import Menu from "../../components/menu/Menu";
import { publicNavigationItems, privateNavigationItems } from "../../data/navigation";
import { useAuth } from "../auth/useAuth";
import { useMenuActions } from "../auth/useMenuActions";

import "./Home.css";

/**
 * Página de inicio. Al pulsar la frase se muestra u oculta el menú; el corazón es la pista.
 */
function Home() {
  const [menuRequested, setMenuRequested] = useState(false);
  const { loading, isAuthenticated } = useAuth();
  const { error, onAction } = useMenuActions();

  // Hasta conocer la sesión no se sabe qué opciones mostrar.
  const menuVisible = menuRequested && !loading;
  const items = isAuthenticated ? privateNavigationItems : publicNavigationItems;

  return (
    <main className="home">
      <Menu
        items={items}
        isVisible={menuVisible}
        expandOnShow
        error={error}
        onAction={onAction}
      />

      <h1 className="home-title">
        <button
          type="button"
          className="home-title-button"
          aria-expanded={menuVisible}
          onClick={() => setMenuRequested((prev) => !prev)}
        >
          Esto solo es una página que dice que te quiero...
          <AiFillHeart
            className={`home-heart ${menuVisible ? "home-heart--hidden" : ""}`}
            aria-hidden="true"
          />
        </button>
      </h1>
    </main>
  );
}

export default Home;
