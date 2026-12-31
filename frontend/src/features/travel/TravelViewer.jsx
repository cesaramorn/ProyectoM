import { FiEdit2, FiTrash2, FiX } from "react-icons/fi";

import Dialog from "../../components/dialog/Dialog";

import PhotoCarousel from "./PhotoCarousel";

import "./TravelViewer.css";

/**
 * Viaje abierto sobre el álbum: fotos, fecha, descripción y sus acciones.
 *
 * @param {object} props Props del componente.
 * @param {object} props.travel Viaje, con sus `fotos`.
 * @param {() => void} props.onEdit Se llama al pulsar «Editar».
 * @param {() => void} props.onDelete Se llama al pulsar «Borrar».
 * @param {() => void} props.onClose Se llama al cerrar.
 */
function TravelViewer({ travel, onEdit, onDelete, onClose }) {
  return (
    <Dialog title={travel.nombre} wide onClose={onClose}>
      <div className="travel-viewer">
        {/* Con otras fotos u otro orden, se vuelve a empezar por la primera. */}
        <PhotoCarousel
          key={travel.imagenes.join(" ")}
          photos={travel.fotos}
          title={travel.nombre}
        />

        <p className="travel-viewer-date">{travel.fecha}</p>
        {travel.descripcion && (
          <p className="travel-viewer-description">{travel.descripcion}</p>
        )}

        <div className="dialog-actions">
          <button type="button" className="dialog-button travel-viewer-action" onClick={onDelete}>
            <FiTrash2 aria-hidden="true" />
            Borrar
          </button>
          <button type="button" className="dialog-button travel-viewer-action" onClick={onEdit}>
            <FiEdit2 aria-hidden="true" />
            Editar
          </button>
        </div>

        <button
          type="button"
          className="travel-viewer-close"
          aria-label="Cerrar"
          title="Cerrar"
          onClick={onClose}
        >
          <FiX aria-hidden="true" />
        </button>
      </div>
    </Dialog>
  );
}

export default TravelViewer;
