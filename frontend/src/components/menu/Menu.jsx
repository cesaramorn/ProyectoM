import { useState } from "react";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";

import MenuItem from "./MenuItem";

import "./Menu.css";

/**
 * Barra de navegación superior, paginada de cuatro en cuatro elementos.
 *
 * @param {object} props Props del componente.
 * @param {Array<{label: string, path?: string, action?: string, variant?: string}>} props.items
 *   Elementos del menú. Cada uno lleva `path` (enlace) o `action` (botón).
 * @param {boolean} props.isVisible Indica si el menú está desplegado.
 * @param {(action: string) => void} [props.onAction] Recibe la acción del botón pulsado.
 */
function Menu({ items, isVisible, onAction }) {
  const [startIndex, setStartIndex] = useState(0);

  const itemsPerPage = 4;

  const canGoBack = startIndex > 0;
  const canGoForward = startIndex + itemsPerPage < items.length;

  const visibleItems = items.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  /**
   * Avanza a la página siguiente del menú, si existe.
   */
  const handleNext = () => {
    if (canGoForward) {
      setStartIndex((prev) => prev + itemsPerPage);
    }
  };

  /**
   * Retrocede a la página anterior del menú, si existe.
   */
  const handlePrevious = () => {
    if (canGoBack) {
      setStartIndex((prev) => prev - itemsPerPage);
    }
  };

  return (
    <nav className={`menu ${isVisible ? "menu--visible" : ""}`}>
      <ul className="menu-list">
        {canGoBack && (
          <li
            className="menu-arrow"
            onClick={handlePrevious}
          >
            <AiOutlineLeft />
          </li>
        )}

        {visibleItems.map((item) => (
          <MenuItem
            key={item.path || item.action}
            label={item.label}
            path={item.path}
            variant={item.variant}
            onClick={item.action ? () => onAction?.(item.action) : undefined}
          />
        ))}

        {canGoForward && (
          <li
            className="menu-arrow"
            onClick={handleNext}
          >
            <AiOutlineRight />
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Menu;