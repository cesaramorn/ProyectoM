import { NavLink } from "react-router-dom";

import "./MenuItem.css";

/**
 * Elemento del menú: un botón si recibe `onClick` y, si no, un enlace a `path`.
 *
 * El enlace a la página actual lleva `aria-current="page"`, que añade `NavLink` y usa el CSS.
 *
 * @param {object} props Props del componente.
 * @param {string} props.label Texto visible.
 * @param {string} [props.path] Ruta de destino. Se ignora si hay `onClick`.
 * @param {() => void} [props.onClick] Acción al pulsar.
 * @param {string} [props.variant] Con `"danger"` se muestra en rojo y separado del resto.
 */
function MenuItem({ label, path, onClick, variant }) {
  const itemClass = `menu-item${variant === "danger" ? " menu-item--danger" : ""}`;

  return (
    <li className={itemClass}>
      {onClick ? (
        <button type="button" className="menu-item-link" onClick={onClick}>{label}</button>
      ) : (
        <NavLink className="menu-item-link" to={path} end={path === "/"}>{label}</NavLink>
      )}
    </li>
  );
}

export default MenuItem;
