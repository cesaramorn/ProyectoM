import { useState } from "react";

import Dialog from "./Dialog";

import "./ConfirmDelete.css";

/**
 * Pide confirmación antes de borrar algo. Si falla, sigue abierta para reintentarlo.
 *
 * @param {object} props Props del componente.
 * @param {string} props.title Título de la ventana.
 * @param {React.ReactNode} props.children Pregunta, que debe nombrar lo que se va a borrar.
 * @param {() => Promise<void>} props.onConfirm Hace el borrado. Debe lanzar el error si falla y
 *   desmontar el componente si no.
 * @param {(error: Error) => string} props.getErrorMessage Traduce el error para mostrarlo.
 * @param {() => void} props.onClose Se llama al cancelar.
 */
function ConfirmDelete({ title, children, onConfirm, getErrorMessage, onClose }) {
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  /**
   * Hace el borrado y muestra el motivo si no se puede.
   */
  const handleConfirm = async () => {
    if (deleting) return;

    setError(null);
    setDeleting(true);
    try {
      await onConfirm();
    } catch (err) {
      console.error("Error deleting:", err);
      setError(getErrorMessage(err));
      setDeleting(false);
    }
  };

  return (
    <Dialog title={title} busy={deleting} onClose={onClose}>
      <div className="confirm-delete">
        <p className="confirm-delete-text">{children}</p>

        {error && <p className="dialog-error" role="alert">{error}</p>}

        <div className="dialog-actions">
          <button type="button" className="dialog-button" disabled={deleting} onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            className="dialog-button dialog-button--danger"
            disabled={deleting}
            onClick={handleConfirm}
          >
            {deleting ? "Borrando…" : "Borrar"}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

export default ConfirmDelete;
