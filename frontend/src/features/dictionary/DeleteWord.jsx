import { useState } from "react";

import WordDialog from "./WordDialog";
import { getWordErrorMessage } from "./wordErrors";

import "./DeleteWord.css";

/**
 * Pide confirmación antes de borrar una palabra. Si falla, sigue abierta para reintentarlo.
 *
 * @param {object} props Props del componente.
 * @param {object} props.word Palabra que se va a borrar.
 * @param {() => Promise<void>} props.onConfirm Borra la palabra. Debe lanzar el error si falla y
 *   desmontar el componente si no.
 * @param {() => void} props.onClose Se llama al cancelar.
 */
function DeleteWord({ word, onConfirm, onClose }) {
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  /**
   * Borra la palabra y muestra el motivo si no se puede.
   */
  const handleConfirm = async () => {
    if (deleting) return;

    setError(null);
    setDeleting(true);
    try {
      await onConfirm();
    } catch (err) {
      console.error("Error deleting word:", err);
      setError(getWordErrorMessage(err));
      setDeleting(false);
    }
  };

  return (
    <WordDialog title="Borrar palabra" busy={deleting} onClose={onClose}>
      <div className="delete-word">
        <p className="delete-word-text">
          ¿Quieres borrar <strong>«{word.palabra}»</strong> del diccionario? No se puede deshacer.
        </p>

        {error && <p className="word-dialog-error" role="alert">{error}</p>}

        <div className="word-dialog-actions">
          <button type="button" className="word-dialog-button" disabled={deleting} onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            className="word-dialog-button word-dialog-button--danger"
            disabled={deleting}
            onClick={handleConfirm}
          >
            {deleting ? "Borrando…" : "Borrar"}
          </button>
        </div>
      </div>
    </WordDialog>
  );
}

export default DeleteWord;
