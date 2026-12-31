import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import AddButton from "../../components/AddButton";
import ConfirmDelete from "../../components/dialog/ConfirmDelete";
import LoadError from "../../components/LoadError";

import TravelCard from "./TravelCard";
import TravelForm from "./TravelForm";
import TravelViewer from "./TravelViewer";
import { getTravelErrorMessage } from "./travelErrors";
import { groupTravels, keepPhotoUrls } from "./travels";
import { deleteTravel, fetchTravels, saveTravel } from "./travelsApi";

import "./Travel.css";

/**
 * Página de viajes: álbum por años, viaje abierto, creación, edición y borrado.
 *
 * El viaje abierto depende de la dirección (`/travel/:id`), para que «atrás» lo cierre.
 */
function Travel() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  // `null` hasta la primera carga correcta, para no confundirlo con un álbum vacío.
  const [travels, setTravels] = useState(null);
  const [loadError, setLoadError] = useState(null);
  // Ventana abierta: { type: "form" | "delete", travel }, o `null`.
  const [dialog, setDialog] = useState(null);
  const addButtonRef = useRef(null);

  const groups = useMemo(() => groupTravels(travels ?? []), [travels]);
  const openTravel = travels?.find((travel) => travel.id === id);

  /**
   * Carga los viajes. Si falla, conserva los que hubiera y muestra el error.
   *
   * @return {Promise<void>} Se resuelve al terminar, incluso si la carga falla.
   */
  const refreshTravels = useCallback(() => {
    return fetchTravels()
      .then((loadedTravels) => {
        setTravels((previous) => keepPhotoUrls(loadedTravels, previous ?? []));
        setLoadError(null);
      })
      .catch((error) => {
        console.error("Error loading travels:", error);
        setLoadError(getTravelErrorMessage(error));
      });
  }, []);

  useEffect(() => {
    refreshTravels();
  }, [refreshTravels]);

  /**
   * Cierra el viaje abierto. Si se abrió desde su dirección no hay álbum al que retroceder.
   */
  const closeTravel = () => {
    if (state?.fromAlbum) navigate(-1);
    else navigate("/travel", { replace: true });
  };

  /**
   * Cierra el formulario o la confirmación sin guardar.
   */
  const closeDialog = () => setDialog(null);

  /**
   * Guarda el viaje del formulario. Si falla, el error lo muestra el propio formulario.
   *
   * @param {object} fields Datos enviados por `TravelForm`.
   * @param {object[]} photos Fotos en orden.
   */
  const handleSubmit = async (fields, photos) => {
    try {
      await saveTravel(fields, photos, dialog.travel);
    } catch (error) {
      // Con respuesta del servidor, el álbum puede estar anticuado: borrado en otro sitio.
      if (error.code) refreshTravels();
      throw error;
    }

    closeDialog();
    refreshTravels();
  };

  /**
   * Borra el viaje confirmado y vuelve al álbum. Si falla, el error lo muestra la propia ventana.
   *
   * El foco pasa al botón de añadir porque la postal desaparece con el viaje.
   */
  const handleDelete = async () => {
    await deleteTravel(dialog.travel.id);

    closeDialog();
    closeTravel();
    await refreshTravels();
    addButtonRef.current?.focus({ preventScroll: true });
  };

  return (
    <section className="travel">
      <header className="travel-header">
        <h1 className="page-title travel-title">Un paseo por nuestras aventuras...</h1>
        {travels && (
          <AddButton ref={addButtonRef} onClick={() => setDialog({ type: "form", travel: null })}>
            Añadir viaje
          </AddButton>
        )}
      </header>

      {loadError && (
        <LoadError onRetry={refreshTravels}>
          {travels ? "El álbum puede no estar al día. " : "No se han podido cargar los viajes. "}
          {loadError}
        </LoadError>
      )}

      {travels && id && !openTravel && (
        <div className="travel-notice" role="alert">
          <p className="travel-notice-text">Ese viaje no existe o se ha borrado.</p>
          <button type="button" className="travel-notice-button" onClick={closeTravel}>
            Entendido
          </button>
        </div>
      )}

      {!travels && !loadError && (
        <p className="travel-message" role="status">Cargando viajes…</p>
      )}

      {travels?.length === 0 && (
        <p className="travel-message">El álbum está vacío. ¡Añade el primer viaje!</p>
      )}

      {groups.map((group) => (
        <section key={group.year} className="travel-group">
          <h2 className="travel-year">{group.year}</h2>
          <ul className="travel-list">
            {group.travels.map((travel) => (
              <li key={travel.id}>
                <TravelCard travel={travel} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      {openTravel && (
        <TravelViewer
          key={openTravel.id}
          travel={openTravel}
          onEdit={() => setDialog({ type: "form", travel: openTravel })}
          onDelete={() => setDialog({ type: "delete", travel: openTravel })}
          onClose={closeTravel}
        />
      )}

      {dialog?.type === "form" && (
        <TravelForm travel={dialog.travel} onSubmit={handleSubmit} onClose={closeDialog} />
      )}
      {dialog?.type === "delete" && (
        <ConfirmDelete
          title="Borrar viaje"
          onConfirm={handleDelete}
          getErrorMessage={getTravelErrorMessage}
          onClose={closeDialog}
        >
          ¿Quieres borrar <strong>«{dialog.travel.nombre}»</strong> y sus fotos? No se puede deshacer.
        </ConfirmDelete>
      )}
    </section>
  );
}

export default Travel;
