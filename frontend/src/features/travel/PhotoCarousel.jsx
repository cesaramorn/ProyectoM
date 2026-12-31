import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiImage } from "react-icons/fi";

import "./PhotoCarousel.css";

/**
 * Fotos de un viaje, una cada vez. Se pasan deslizando, con los botones o con las flechas del teclado.
 *
 * El navegador resuelve el deslizamiento (`scroll-snap`), así que la foto actual se deduce siempre de
 * la posición de la tira. Con una sola foto no hay controles.
 *
 * @param {object} props Props del componente.
 * @param {{imagen: string, imagenUrl: string | null}[]} props.photos Fotos en orden.
 * @param {string} props.title Nombre del viaje, para describir las fotos.
 */
function PhotoCarousel({ photos, title }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const hasControls = photos.length > 1;
  const isFirst = index === 0;
  const isLast = index === photos.length - 1;

  /**
   * Actualiza la foto actual según la posición de la tira.
   */
  const handleScroll = () => {
    const { scrollLeft, clientWidth } = trackRef.current;
    setIndex(Math.round(scrollLeft / clientWidth));
  };

  /**
   * Pasa a otra foto. En los extremos no hace nada.
   *
   * @param {number} step `1` para la siguiente y `-1` para la anterior.
   */
  const move = (step) => {
    const target = index + step;
    if (target < 0 || target >= photos.length) return;

    const track = trackRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.scrollTo({
      left: target * track.clientWidth,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  /**
   * Atiende a las flechas, en lugar del desplazamiento propio del navegador.
   *
   * @param {React.KeyboardEvent<HTMLDivElement>} e Evento de teclado.
   */
  const handleKeyDown = (e) => {
    if (!hasControls || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;

    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <div className="photo-carousel" onKeyDown={handleKeyDown}>
      <div
        ref={trackRef}
        className="photo-carousel-track"
        role="group"
        aria-label={`Fotos de ${title}`}
        tabIndex={hasControls ? 0 : undefined}
        onScroll={handleScroll}
      >
        {photos.map((photo, i) => (
          <div key={photo.imagen} className="photo-carousel-slide">
            {photo.imagenUrl ? (
              <img
                className="photo-carousel-image"
                src={photo.imagenUrl}
                alt={hasControls ? `${title}, foto ${i + 1}` : title}
                loading="lazy"
              />
            ) : (
              <p className="photo-carousel-missing">
                <FiImage aria-hidden="true" />
                Foto no disponible
              </p>
            )}
          </div>
        ))}
      </div>

      {hasControls && (
        <>
          {/* Con `disabled` se perdería el foco al llegar al final. */}
          <button
            type="button"
            className="photo-carousel-button photo-carousel-button--previous"
            aria-label="Foto anterior"
            aria-disabled={isFirst}
            onClick={() => move(-1)}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="photo-carousel-button photo-carousel-button--next"
            aria-label="Foto siguiente"
            aria-disabled={isLast}
            onClick={() => move(1)}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
          <p className="photo-carousel-position" role="status">{index + 1} de {photos.length}</p>
        </>
      )}
    </div>
  );
}

export default PhotoCarousel;
