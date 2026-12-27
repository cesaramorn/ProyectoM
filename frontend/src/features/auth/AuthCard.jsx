import Menu from "../../components/menu/Menu";
import { publicNavigationItems } from "../../data/navigation";

import "./AuthCard.css";

/**
 * Página con la tarjeta común de acceso, sobre el fondo de nubes.
 *
 * @param {object} props Props del componente.
 * @param {string} props.title Título de la tarjeta.
 * @param {boolean} [props.hasMenu] Con `false` se oculta el menú, para los pasos en los que no se
 *   puede ir a otra página.
 * @param {React.ReactNode} props.children Contenido de la tarjeta.
 */
function AuthCard({ title, hasMenu = true, children }) {
  return (
    <>
      {hasMenu && <Menu items={publicNavigationItems} isVisible />}

      <main className="auth-page">
        <section className="auth-card">
          <h1 className="auth-card-title">{title}</h1>
          {children}
        </section>
      </main>
    </>
  );
}

export default AuthCard;
