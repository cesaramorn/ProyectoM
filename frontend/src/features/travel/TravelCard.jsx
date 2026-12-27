import "./TravelCard.css";

/**
 * Tarjeta de un viaje, con su foto y su descripción.
 *
 * @param {object} props Props del componente.
 * @param {string | null} props.image URL de la foto, o `null` si no se puede mostrar.
 * @param {string} props.title Nombre del viaje.
 * @param {string} props.date Fecha en texto, como "marzo de 2024".
 * @param {string} props.description Descripción del viaje.
 */
function TravelCard({
  image,
  title,
  date,
  description,
}) {
  return (
    <article className="travel-card">
      {image && (
        <img
          className="travel-card-image"
          src={image}
          alt={title}
          loading="lazy"
        />
      )}

      <div className="travel-card-content">
        <h2 className="travel-card-title">
          {title}
        </h2>

        <p className="travel-card-date">
          {date}
        </p>

        <p className="travel-card-description">
          {description}
        </p>
      </div>
    </article>
  );
}

export default TravelCard;