import { FiEdit2, FiTrash2 } from "react-icons/fi";

import "./WordEntry.css";

/**
 * Entrada del diccionario: palabra, autor, definición y sus acciones.
 *
 * @param {object} props Props del componente.
 * @param {object} props.word Fila de la tabla `Palabras`.
 * @param {(word: object) => void} props.onEdit Recibe la palabra que se quiere editar.
 * @param {(word: object) => void} props.onDelete Recibe la palabra que se quiere borrar.
 */
function WordEntry({ word, onEdit, onDelete }) {
  return (
    <article className="word-entry" data-author={word.autor}>
      <header className="word-entry-header">
        <h3 className="word-entry-word">{word.palabra}</h3>
        <span className="word-entry-author">{word.autor}</span>
      </header>

      <p className="word-entry-definition">{word.definicion}</p>

      <div className="word-entry-actions">
        <button
          type="button"
          className="word-entry-action"
          aria-label={`Editar «${word.palabra}»`}
          title="Editar"
          onClick={() => onEdit(word)}
        >
          <FiEdit2 aria-hidden="true" />
        </button>
        <button
          type="button"
          className="word-entry-action word-entry-action--delete"
          aria-label={`Borrar «${word.palabra}»`}
          title="Borrar"
          onClick={() => onDelete(word)}
        >
          <FiTrash2 aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default WordEntry;
