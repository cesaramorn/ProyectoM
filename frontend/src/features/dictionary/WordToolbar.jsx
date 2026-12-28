import { FiSearch, FiX } from "react-icons/fi";

import { AUTHORS } from "./words";

import "./WordToolbar.css";

/**
 * Buscador y filtro por autor.
 *
 * @param {object} props Props del componente.
 * @param {string} props.query Texto que se busca.
 * @param {string | null} props.author Autor elegido, o `null` para todos.
 * @param {(query: string) => void} props.onQueryChange Recibe el texto nuevo.
 * @param {(author: string | null) => void} props.onAuthorChange Recibe el autor nuevo, o `null`.
 */
function WordToolbar({ query, author, onQueryChange, onAuthorChange }) {
  return (
    <div className="word-toolbar">
      <div className="word-toolbar-search">
        <FiSearch className="word-toolbar-icon" aria-hidden="true" />
        <input
          className="word-toolbar-input"
          type="text"
          enterKeyHint="search"
          aria-label="Buscar en el diccionario"
          placeholder="Buscar una palabra…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        {query && (
          <button
            type="button"
            className="word-toolbar-clear"
            aria-label="Borrar la búsqueda"
            onClick={() => onQueryChange("")}
          >
            <FiX aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="word-toolbar-authors" role="group" aria-label="Filtrar por autor">
        {[null, ...AUTHORS].map((option) => (
          <button
            key={option ?? "todas"}
            type="button"
            className="word-toolbar-author"
            data-author={option}
            aria-pressed={author === option}
            onClick={() => onAuthorChange(option)}
          >
            {option ?? "Todas"}
          </button>
        ))}
      </div>
    </div>
  );
}

export default WordToolbar;
