import { useEffect, useState } from "react";

import TravelCard from "./TravelCard";

import { parseSpanishMonthYear } from "./date";
import { fetchTravels } from "./travelsApi";

import "./Travel.css";

/**
 * Página de viajes, del más reciente al más antiguo.
 */
function Travel() {
  const [travels, setTravels] = useState([]);

  useEffect(() => {
    /**
     * Carga los viajes y los ordena. Si falla, solo lo registra en la consola.
     */
    async function loadTravels() {
      try {
        const loadedTravels = await fetchTravels();

        setTravels(
          loadedTravels.sort(
            (a, b) =>
              parseSpanishMonthYear(b.fecha) -
              parseSpanishMonthYear(a.fecha)
          )
        );
      } catch (error) {
        console.error("Error fetching travels:", error);
      }
    }

    loadTravels();
  }, []);

  return (
    <section className="travel-page">
      <h1 className="page-title">
        Un paseo por nuestras aventuras...
      </h1>

      <div className="travel-list">
        {travels.map((travel) => (
          <TravelCard
            key={travel.id}
            image={travel.imagenUrl}
            title={travel.nombre}
            date={travel.fecha}
            description={travel.descripcion}
          />
        ))}
      </div>
    </section>
  );
}

export default Travel;