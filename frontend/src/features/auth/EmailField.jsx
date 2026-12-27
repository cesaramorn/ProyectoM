import { useId } from "react";

import "./AuthField.css";

/**
 * Campo de email con su etiqueta.
 *
 * @param {object} props Props del componente.
 * @param {string} props.value Texto actual.
 * @param {(value: string) => void} props.onChange Recibe el texto nuevo.
 */
function EmailField({ value, onChange }) {
  const id = useId();

  return (
    <div className="auth-field">
      <label className="auth-field-label" htmlFor={id}>Email</label>
      <input
        id={id}
        className="auth-field-input"
        type="email"
        name="email"
        autoComplete="username"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default EmailField;
