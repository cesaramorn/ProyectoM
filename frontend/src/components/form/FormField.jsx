import { useId } from "react";

import "./FormField.css";

/**
 * Campo de formulario con su etiqueta y su mensaje de error, relacionados para los lectores de pantalla.
 *
 * El resto de props pasan al control. Los grupos de controles usan las mismas clases en un `fieldset`.
 *
 * @param {object} props Props del componente.
 * @param {string} props.label Texto de la etiqueta.
 * @param {string} [props.error] Mensaje de error, si lo hay.
 * @param {"input" | "textarea" | "select"} [props.as] Control que se muestra.
 */
function FormField({ label, error, as: Control = "input", ...controlProps }) {
  const id = useId();
  const multilineClass = Control === "textarea" ? " form-field-input--multiline" : "";

  return (
    <div className="form-field">
      <label className="form-field-label" htmlFor={id}>{label}</label>
      <Control
        {...controlProps}
        id={id}
        className={`form-field-input${multilineClass}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && <p id={`${id}-error`} className="form-field-error">{error}</p>}
    </div>
  );
}

export default FormField;
