import { useId, useLayoutEffect, useRef } from "react";

import "./WordDialog.css";

/**
 * Ventana sobre la página, abierta mientras el componente esté montado.
 *
 * Usa `<dialog>`, que ya retiene el foco, lo devuelve al cerrar y atiende a Escape. No se cierra al
 * pulsar fuera, para no perder lo escrito.
 *
 * PENDIENTE: hacerla común en `src/components/` cuando se revisen Recetas y Viajes. Moverla, no
 * copiarla.
 *
 * @param {object} props Props del componente.
 * @param {string} props.title Título de la ventana.
 * @param {boolean} props.busy Si hay una operación en curso; mientras tanto no se puede cerrar.
 * @param {() => void} props.onClose Se llama al pulsar Escape. Debe desmontar el componente.
 * @param {React.ReactNode} props.children Contenido.
 */
function WordDialog({ title, busy, onClose, children }) {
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
      className="word-dialog"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={handleClose}
    >
      <h2 id={titleId} className="word-dialog-title">{title}</h2>
      {children}
    </dialog>
  );
}

export default WordDialog;
