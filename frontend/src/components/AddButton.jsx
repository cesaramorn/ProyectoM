import { FiPlus } from "react-icons/fi";

import "./AddButton.css";

/**
 * Botón principal de una página, para añadir un elemento.
 *
 * @param {object} props Props del componente.
 * @param {React.Ref<HTMLButtonElement>} [props.ref] Referencia al botón, para darle el foco.
 * @param {() => void} props.onClick Acción al pulsar.
 * @param {React.ReactNode} props.children Texto del botón.
 */
function AddButton({ ref, onClick, children }) {
  return (
    <button ref={ref} type="button" className="add-button" onClick={onClick}>
      <FiPlus aria-hidden="true" />
      {children}
    </button>
  );
}

export default AddButton;
