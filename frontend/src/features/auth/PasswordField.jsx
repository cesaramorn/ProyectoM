import { useId, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

import "./AuthField.css";

/**
 * Campo de contraseña con su etiqueta y un botón para ver lo escrito.
 *
 * @param {object} props Props del componente.
 * @param {string} props.label Texto de la etiqueta.
 * @param {string} props.name Nombre del campo en el formulario.
 * @param {string} props.value Texto actual.
 * @param {(value: string) => void} props.onChange Recibe el texto nuevo.
 * @param {"current-password" | "new-password"} props.autoComplete Indica al gestor de contraseñas
 *   si debe rellenar la guardada o proponer una nueva.
 */
function PasswordField({ label, name, value, onChange, autoComplete }) {
  const [isShown, setIsShown] = useState(false);
  const id = useId();

  return (
    <div className="auth-field">
      <label className="auth-field-label" htmlFor={id}>{label}</label>
      <div className="auth-field-box">
        <input
          id={id}
          className="auth-field-input auth-field-input--password"
          type={isShown ? "text" : "password"}
          name={name}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          className="auth-field-toggle"
          aria-label={isShown ? "Ocultar contraseña" : "Mostrar contraseña"}
          onClick={() => setIsShown((prev) => !prev)}
        >
          {isShown ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
        </button>
      </div>
    </div>
  );
}

export default PasswordField;
