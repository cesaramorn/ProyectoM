import { useEffect, useRef, useState } from "react";

import Dialog from "../../components/dialog/Dialog";
import FormField from "../../components/form/FormField";

import { MONTHS, splitMonthYear } from "./date";
import PhotoPicker from "./PhotoPicker";
import { getTravelErrorMessage } from "./travelErrors";
import { cleanFields, validateTravel } from "./travels";

import "./TravelForm.css";

/**
 * Formulario para añadir o editar un viaje.
 *
 * Si no se puede guardar, sigue abierto con los datos y las fotos elegidas, y muestra el motivo.
 *
 * @param {object} props Props del componente.
 * @param {object | null} props.travel Viaje que se edita, o `null` para añadir uno.
 * @param {(fields: object, photos: object[]) => Promise<void>} props.onSubmit Guarda los datos, ya
 *   limpios y validados. Debe lanzar el error si falla y desmontar el formulario si no.
 * @param {() => void} props.onClose Se llama al cancelar.
 */
function TravelForm({ travel, onSubmit, onClose }) {
  const formRef = useRef(null);
  const [fields, setFields] = useState({
    nombre: travel?.nombre ?? "",
    ...splitMonthYear(travel?.fecha ?? ""),
    descripcion: travel?.descripcion ?? "",
  });
  const [photos, setPhotos] = useState(() =>
    (travel?.fotos ?? []).map(({ imagen, imagenUrl }) => ({ key: imagen, url: imagenUrl, imagen }))
  );
  const [preparing, setPreparing] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [saving, setSaving] = useState(false);
  const blobUrlsRef = useRef(new Set());

  // Libera las vistas previas al cerrar, también las de las fotos que se quitaron.
  useEffect(() => {
    const blobUrls = blobUrlsRef.current;

    return () => blobUrls.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  /**
   * Actualiza un campo y retira su error, que ya no corresponde a lo escrito.
   *
   * El mes y el año se validan juntos, así que se retiran los dos.
   *
   * @param {React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>} e Evento
   *   del campo.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleared = name === "mes" || name === "anio"
      ? { mes: undefined, anio: undefined }
      : { [name]: undefined };

    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, ...cleared }));
  };

  /**
   * Actualiza las fotos y retira su error.
   *
   * @param {object[]} newPhotos Lista enviada por `PhotoPicker`.
   */
  const handlePhotosChange = (newPhotos) => {
    newPhotos.filter((photo) => photo.file).forEach((photo) => blobUrlsRef.current.add(photo.url));
    setPhotos(newPhotos);
    setErrors((prev) => ({ ...prev, fotos: undefined }));
  };

  /**
   * Valida y guarda. Con errores, lleva el foco al primer campo que hay que corregir.
   *
   * @param {React.FormEvent<HTMLFormElement>} e Evento de envío.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || preparing) return;

    const cleaned = cleanFields(fields);
    const newErrors = validateTravel(cleaned, photos.length);
    const [firstError] = Object.keys(newErrors);

    setErrors(newErrors);
    setSubmitError(null);
    if (firstError) {
      formRef.current.querySelector(`[name="${firstError}"]`).focus();
      return;
    }

    setSaving(true);
    try {
      await onSubmit(cleaned, photos);
    } catch (error) {
      console.error("Error saving travel:", error);
      setSubmitError(getTravelErrorMessage(error));
      setSaving(false);
    }
  };

  return (
    <Dialog title={travel ? "Editar viaje" : "Nuevo viaje"} busy={saving} onClose={onClose}>
      <form ref={formRef} className="travel-form" noValidate onSubmit={handleSubmit}>
        <FormField
          label="Nombre"
          name="nombre"
          autoComplete="off"
          value={fields.nombre}
          error={errors.nombre}
          onChange={handleChange}
        />

        <div className="travel-form-date">
          <FormField
            as="select"
            label="Mes"
            name="mes"
            value={fields.mes}
            error={errors.mes}
            onChange={handleChange}
          >
            <option value="">Elige…</option>
            {MONTHS.map((month) => (
              <option key={month} value={month}>{month}</option>
            ))}
          </FormField>
          <FormField
            label="Año"
            name="anio"
            inputMode="numeric"
            maxLength={4}
            autoComplete="off"
            value={fields.anio}
            error={errors.anio}
            onChange={handleChange}
          />
        </div>

        <FormField
          as="textarea"
          label="Descripción (opcional)"
          name="descripcion"
          rows={5}
          value={fields.descripcion}
          onChange={handleChange}
        />

        <PhotoPicker
          photos={photos}
          error={errors.fotos}
          preparing={preparing}
          onPreparingChange={setPreparing}
          onChange={handlePhotosChange}
        />

        {submitError && <p className="dialog-error" role="alert">{submitError}</p>}

        <div className="dialog-actions">
          <button type="button" className="dialog-button" disabled={saving} onClick={onClose}>
            Cancelar
          </button>
          <button
            type="submit"
            className="dialog-button dialog-button--primary"
            disabled={saving || preparing}
          >
            {saving ? "Guardando…" : "Guardar"}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export default TravelForm;
