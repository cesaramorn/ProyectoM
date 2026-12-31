import { useId, useRef, useState } from "react";

import Dialog from "../../components/dialog/Dialog";
import FormField from "../../components/form/FormField";

import { getWordErrorMessage } from "./wordErrors";
import { AUTHORS, cleanFields, validateWord } from "./words";

import "./WordForm.css";

/**
 * Formulario para añadir o editar una palabra.
 *
 * Si no se puede guardar, sigue abierto con lo escrito y muestra el motivo.
 *
 * @param {object} props Props del componente.
 * @param {object | null} props.word Palabra que se edita, o `null` para añadir una.
 * @param {object[]} props.words Palabras del diccionario, para detectar repetidas.
 * @param {(fields: object) => Promise<void>} props.onSubmit Guarda los datos, ya limpios y validados.
 *   Debe lanzar el error si falla y desmontar el formulario si no.
 * @param {() => void} props.onClose Se llama al cancelar.
 */
function WordForm({ word, words, onSubmit, onClose }) {
  const authorErrorId = useId();
  const formRef = useRef(null);
  const [fields, setFields] = useState({
    palabra: word?.palabra ?? "",
    definicion: word?.definicion ?? "",
    autor: word?.autor ?? "",
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [saving, setSaving] = useState(false);

  /**
   * Actualiza un campo y retira su error, que ya no corresponde a lo escrito.
   *
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e Evento del campo.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  /**
   * Valida y guarda. Con errores, lleva el foco al primer campo que hay que corregir.
   *
   * @param {React.FormEvent<HTMLFormElement>} e Evento de envío.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;

    const cleaned = cleanFields(fields);
    const newErrors = validateWord(cleaned, words, word?.id);
    const [firstError] = Object.keys(newErrors);

    setErrors(newErrors);
    setSubmitError(null);
    if (firstError) {
      formRef.current.querySelector(`[name="${firstError}"]`).focus();
      return;
    }

    setSaving(true);
    try {
      await onSubmit(cleaned);
    } catch (error) {
      console.error("Error saving word:", error);
      setSubmitError(getWordErrorMessage(error));
      setSaving(false);
    }
  };

  return (
    <Dialog title={word ? "Editar palabra" : "Nueva palabra"} busy={saving} onClose={onClose}>
      <form ref={formRef} className="word-form" noValidate onSubmit={handleSubmit}>
        <FormField
          label="Palabra"
          name="palabra"
          autoComplete="off"
          value={fields.palabra}
          error={errors.palabra}
          onChange={handleChange}
        />
        <FormField
          as="textarea"
          label="Definición"
          name="definicion"
          rows={4}
          value={fields.definicion}
          error={errors.definicion}
          onChange={handleChange}
        />

        <fieldset
          className="form-field"
          aria-invalid={Boolean(errors.autor)}
          aria-describedby={errors.autor ? authorErrorId : undefined}
        >
          <legend className="form-field-label">¿De quién es?</legend>
          <div className="word-form-authors">
            {AUTHORS.map((author) => (
              <label key={author} className="word-form-author" data-author={author}>
                <input
                  className="word-form-radio"
                  type="radio"
                  name="autor"
                  value={author}
                  checked={fields.autor === author}
                  onChange={handleChange}
                />
                {author}
              </label>
            ))}
          </div>
          {errors.autor && (
            <p id={authorErrorId} className="form-field-error">{errors.autor}</p>
          )}
        </fieldset>

        {submitError && <p className="dialog-error" role="alert">{submitError}</p>}

        <div className="dialog-actions">
          <button type="button" className="dialog-button" disabled={saving} onClick={onClose}>
            Cancelar
          </button>
          <button
            type="submit"
            className="dialog-button dialog-button--primary"
            disabled={saving}
          >
            {saving ? "Guardando…" : "Guardar"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export default WordForm;
