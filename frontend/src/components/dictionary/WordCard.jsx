import "./WordCard.css";

const authorColors = {
  cesar: "#f4b400",
  monica: "#a760d3",
};

/**
 * Muestra una palabra del diccionario con el color de su autor.
 *
 * El autor se compara sin mayúsculas ni tildes. Si no está en `authorColors`, se usa
 * el color por defecto.
 *
 * @param {object} props Props del componente.
 * @param {string} props.word Palabra.
 * @param {string} props.definition Definición.
 * @param {string} [props.author] Nombre del autor.
 */
function WordCard({ word, definition, author }) {
  const sanitized = author
    ?.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const color = authorColors[sanitized];

  return (
    <article className="word-card">
      <h3 style={color ? { color } : undefined}>{word}</h3>
      <p>{definition}</p>
    </article>
  );
}
export default WordCard;