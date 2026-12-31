import { FiImage } from "react-icons/fi";
import { Link } from "react-router-dom";

import { splitMonthYear } from "./date";

import "./TravelCard.css";

/**
 * Postal de un viaje en el álbum: portada, nombre y mes. Enlaza con la dirección del viaje.
 *
 * El enlace indica que se viene del álbum, para que al cerrar el viaje se pueda retroceder.
 *
 * @param {object} props Props del componente.
 * @param {object} props.travel Viaje, con sus `fotos`.
 */
function TravelCard({ travel }) {
  const cover = travel.fotos[0].imagenUrl;
  const photoCount = travel.fotos.length;

  return (
    <Link className="travel-card" to={`/travel/${travel.id}`} state={{ fromAlbum: true }}>
      <span className="travel-card-cover">
        {cover ? (
          <img className="travel-card-image" src={cover} alt="" loading="lazy" />
        ) : (
          <FiImage className="travel-card-placeholder" aria-hidden="true" />
        )}
        {photoCount > 1 && (
          <span className="travel-card-count">
            <FiImage aria-hidden="true" />
            {photoCount}
            <span className="travel-card-count-label"> fotos</span>
          </span>
        )}
      </span>
      <span className="travel-card-title">{travel.nombre}</span>
      <span className="travel-card-month">{splitMonthYear(travel.fecha).mes}</span>
    </Link>
  );
}

export default TravelCard;
