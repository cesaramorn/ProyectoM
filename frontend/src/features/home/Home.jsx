import { useState } from "react";
import { AiFillHeart } from "react-icons/ai";

import Menu from "../../components/menu/Menu";
import { publicNavigationItems, privateNavigationItems } from "../../data/navigation";
import { useAuth } from "../auth/useAuth";
import { useMenuActions } from "../auth/useMenuActions";

import { getGreeting } from "./greeting";
import "./Home.css";

/**
 * Página de inicio. Al pulsar la frase se muestra u oculta el menú; el corazón es la pista.
 *
 * Con sesión, el corazón cambia de color y aparece un saludo.
 */
function Home() {
  const [menuRequested, setMenuRequested] = useState(false);
  const { user, loading, isAuthenticated } = useAuth();
  const { error, onAction } = useMenuActions();

  // Hasta conocer la sesión no se sabe qué opciones mostrar.
  const menuVisible = menuRequested && !loading;
  const items = isAuthenticated ? privateNavigationItems : publicNavigationItems;

  const greeting = getGreeting(user);
  const heartClass = [
    "home-heart",
    isAuthenticated && "home-heart--signed-in",
    menuVisible && "home-heart--hidden",
  ].filter(Boolean).join(" ");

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
          <AiFillHeart className={heartClass} aria-hidden="true" />
        </button>
      </h1>

      {greeting && <p className="home-greeting">{greeting}</p>}
    </main>
  );
}

export default Home;
