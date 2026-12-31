import { useId, useLayoutEffect, useRef } from "react";

import "./Dialog.css";

/**
 * Ventana sobre la página, abierta mientras el componente esté montado.
 *
 * Usa `<dialog>`, que ya retiene el foco, lo devuelve al cerrar y atiende a Escape. No se cierra al
 * pulsar fuera, para no perder lo escrito.
 *
 * @param {object} props Props del componente.
 * @param {string} props.title Título de la ventana.
 * @param {boolean} [props.wide] Si debe ser ancha, para contenido con imágenes.
 * @param {boolean} [props.busy] Si hay una operación en curso; mientras tanto no se puede cerrar.
 * @param {() => void} props.onClose Se llama al pulsar Escape. Debe desmontar el componente.
 * @param {React.ReactNode} props.children Contenido.
 */
function Dialog({ title, wide = false, busy = false, onClose, children }) {
  const titleId = useId();
  const dialogRef = useRef(null);

  // Al desmontar hay que cerrarla antes de que salga de la página, o no devuelve el foco.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();

    return () => dialog.close();
  }, []);

  /**
   * Atiende a Escape: el cierre lo decide el estado de la página, no el navegador.
   *
   * @param {React.SyntheticEvent<HTMLDialogElement>} e Evento `cancel`.
   */
  const handleCancel = (e) => {
    // Al cancelar un selector de archivos, su propio evento `cancel` también llega hasta aquí.
    if (e.target !== e.currentTarget) return;

    e.preventDefault();
    if (!busy) onClose();
  };

  /**
   * Cubre los cierres que el navegador fuerza, como al pulsar Escape dos veces seguidas en Chrome.
   */
  const handleClose = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    if (busy) dialog.showModal();
    else onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={`dialog${wide ? " dialog--wide" : ""}`}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={handleClose}
    >
      <h2 id={titleId} className="dialog-title">{title}</h2>
      {children}
    </dialog>
  );
}

export default Dialog;
