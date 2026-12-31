import { useEffect, useId, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiImage, FiPlus, FiX } from "react-icons/fi";

import { getImageError, IMAGE_TYPES } from "../../utils/imageFile";

import { resizeImage } from "./resizeImage";
import { MAX_PHOTOS } from "./travels";

import "./PhotoPicker.css";

// Mayor que el límite del bucket, porque lo que se sube es la versión reducida.
const MAX_ORIGINAL_MB = 30;

/**
 * Selector de las fotos de un viaje: añadir varias a la vez, quitarlas y ordenarlas.
 *
 * Las reduce al elegirlas, para avisar en el momento de las que no se pueden leer.
 *
 * @param {object} props Props del componente.
 * @param {{key: string, url: string | null, imagen?: string, file?: Blob}[]} props.photos Fotos en
 *   orden. Las guardadas llevan `imagen` y las nuevas, `file`.
 * @param {string} [props.error] Mensaje de error del campo.
 * @param {boolean} props.preparing Si se están reduciendo fotos; mientras, no se pueden cambiar.
 * @param {(preparing: boolean) => void} props.onPreparingChange Se llama al empezar y al terminar.
 * @param {(photos: object[]) => void} props.onChange Recibe la lista nueva. Las direcciones `blob:`
 *   que contiene las libera quien la guarda.
 */
function PhotoPicker({ photos, error, preparing, onPreparingChange, onChange }) {
  const id = useId();
  const inputRef = useRef(null);
  const listRef = useRef(null);
  // Botón que debe recibir el foco cuando la lista ya se ha pintado con el cambio.
  const pendingFocusRef = useRef(null);
  const [notices, setNotices] = useState([]);
  const isFull = photos.length >= MAX_PHOTOS;

  useEffect(() => {
    if (!pendingFocusRef.current) return;

    const target = listRef.current?.querySelector(pendingFocusRef.current) ?? inputRef.current;
    pendingFocusRef.current = null;
    target.focus();
  }, [photos]);

  /**
   * Reduce y añade las fotos elegidas hasta llegar al máximo, y explica cuáles se quedan fuera.
   *
   * Van de una en una: varias fotos grandes a la vez pueden agotar la memoria de un móvil.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e Evento del selector de archivos.
   */
  const handleFilesChange = async (e) => {
    const files = [...e.target.files];
    // Vacío, para que elegir otra vez el mismo archivo también cuente como cambio.
    e.target.value = "";
    if (files.length === 0) return;

    const added = [];
    const newNotices = [];

    setNotices([]);
    onPreparingChange(true);
    for (const file of files) {
      if (photos.length + added.length >= MAX_PHOTOS) {
        newNotices.push(`El máximo es de ${MAX_PHOTOS} fotos: las demás no se han añadido.`);
        break;
      }

      const fileError = getImageError(file, MAX_ORIGINAL_MB);
      if (fileError) {
        newNotices.push(`«${file.name}»: ${fileError}`);
        continue;
      }

      try {
        const resized = await resizeImage(file);
        const url = URL.createObjectURL(resized);
        added.push({ key: url, url, file: resized });
      } catch (err) {
        console.error("Error resizing photo:", err);
        newNotices.push(`«${file.name}»: no se ha podido leer la imagen.`);
      }
    }

    setNotices(newNotices);
    onPreparingChange(false);
    if (added.length > 0) onChange([...photos, ...added]);
  };

  /**
   * Cambia de sitio una foto y mantiene el foco en su botón, para poder seguir moviéndola.
   *
   * @param {number} index Posición actual.
   * @param {number} step `1` para retrasarla y `-1` para adelantarla.
   */
  const movePhoto = (index, step) => {
    const target = index + step;
    if (preparing || target < 0 || target >= photos.length) return;

    const reordered = [...photos];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];

    pendingFocusRef.current = `li:nth-child(${target + 1}) [data-step="${step}"]`;
    onChange(reordered);
  };

  /**
   * Quita una foto. El foco pasa a la que ocupa su lugar o, si no hay, al botón de añadir.
   *
   * @param {number} index Posición de la foto.
   */
  const removePhoto = (index) => {
    if (preparing) return;

    pendingFocusRef.current = `li:nth-child(${index + 1}) [data-remove]`;
    setNotices([]);
    onChange(photos.filter((_, i) => i !== index));
  };

  return (
    <fieldset
      className="form-field"
      aria-invalid={Boolean(error)}
      aria-describedby={`${id}-help${error ? ` ${id}-error` : ""}`}
    >
      <legend className="form-field-label">Fotos ({photos.length} de {MAX_PHOTOS})</legend>
      <p id={`${id}-help`} className="photo-picker-help">
        Entre 1 y {MAX_PHOTOS}. La primera es la portada.
      </p>

      {photos.length > 0 && (
        <ol ref={listRef} className="photo-picker-list">
          {photos.map((photo, i) => (
            <li key={photo.key} className="photo-picker-item">
              <div className="photo-picker-frame">
                {photo.url ? (
                  <img className="photo-picker-image" src={photo.url} alt={`Foto ${i + 1}`} />
                ) : (
                  <FiImage role="img" aria-label={`Foto ${i + 1}, no disponible`} />
                )}
                {i === 0 && <span className="photo-picker-cover">Portada</span>}
              </div>
              <div className="photo-picker-actions">
                <button
                  type="button"
                  className="photo-picker-button"
                  data-step="-1"
                  aria-label={`Adelantar la foto ${i + 1}`}
                  aria-disabled={i === 0}
                  onClick={() => movePhoto(i, -1)}
                >
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="photo-picker-button photo-picker-button--remove"
                  data-remove
                  aria-label={`Quitar la foto ${i + 1}`}
                  onClick={() => removePhoto(i)}
                >
                  <FiX aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="photo-picker-button"
                  data-step="1"
                  aria-label={`Retrasar la foto ${i + 1}`}
                  aria-disabled={i === photos.length - 1}
                  onClick={() => movePhoto(i, 1)}
                >
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <label className={`photo-picker-add${isFull || preparing ? " photo-picker-add--disabled" : ""}`}>
        <input
          ref={inputRef}
          className="photo-picker-input"
          type="file"
          name="fotos"
          multiple
          accept={IMAGE_TYPES.join(",")}
          disabled={isFull || preparing}
          onChange={handleFilesChange}
        />
        <FiPlus aria-hidden="true" />
        {preparing ? "Preparando fotos…" : "Añadir fotos"}
      </label>

      <div role="status">
        {notices.map((notice) => (
          <p key={notice} className="form-field-error">{notice}</p>
        ))}
      </div>
      {error && <p id={`${id}-error`} className="form-field-error">{error}</p>}
    </fieldset>
  );
}

export default PhotoPicker;
