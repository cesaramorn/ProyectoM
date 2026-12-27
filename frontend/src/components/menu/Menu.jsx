import { useEffect, useId, useRef, useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

import MenuItem from "./MenuItem";

import "./Menu.css";

/**
 * Barra de navegación superior. Por debajo de 768px, las opciones van en un desplegable.
 *
 * @param {object} props Props del componente.
 * @param {Array<{label: string, path?: string, action?: string, variant?: string}>} props.items
 *   Elementos del menú. Cada uno lleva `path` (enlace) o `action` (botón).
 * @param {boolean} props.isVisible Indica si se muestra la barra.
 * @param {boolean} [props.expandOnShow] En móvil, abre el desplegable al aparecer la barra. Evita
 *   una segunda pulsación en el inicio, donde la barra ya se ha pedido al tocar la frase.
 * @param {string | null} [props.error] Mensaje si la última acción ha fallado.
 * @param {(action: string) => void} [props.onAction] Recibe la acción del botón pulsado.
 */
function Menu({ items, isVisible, expandOnShow = false, error, onAction }) {
  const [isExpanded, setIsExpanded] = useState(isVisible && expandOnShow);
  const [wasVisible, setWasVisible] = useState(isVisible);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const listId = useId();

  if (isVisible !== wasVisible) {
    setWasVisible(isVisible);
    setIsExpanded(isVisible && expandOnShow);
  }

  useEffect(() => {
    if (!isExpanded) return undefined;

    /**
     * Cierra el desplegable al pulsar fuera de él.
     *
     * @param {PointerEvent} e Pulsación en cualquier parte de la página.
     */
    const handlePointerDown = (e) => {
      if (!navRef.current?.contains(e.target)) setIsExpanded(false);
    };

    /**
     * Cierra el desplegable con Escape y devuelve el foco al botón que lo abre.
     *
     * @param {KeyboardEvent} e Tecla pulsada.
     */
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setIsExpanded(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpanded]);

  return (
    <nav
      ref={navRef}
      className={`menu ${isVisible ? "menu--visible" : ""}`}
      aria-label="Principal"
    >
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={isExpanded}
        aria-controls={listId}
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        {isExpanded ? <AiOutlineClose /> : <AiOutlineMenu />}
        Menú
      </button>

      <ul
        id={listId}
        className={`menu-list ${isExpanded ? "menu-list--expanded" : ""}`}
        onClick={() => setIsExpanded(false)}
      >
        {items.map((item) => (
          <MenuItem
            key={item.path || item.action}
            label={item.label}
            path={item.path}
            variant={item.variant}
            onClick={item.action ? () => onAction?.(item.action) : undefined}
          />
        ))}
      </ul>

      {error && <p className="menu-error" role="alert">{error}</p>}
    </nav>
  );
}

export default Menu;
