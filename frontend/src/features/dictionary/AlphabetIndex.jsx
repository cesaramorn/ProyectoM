import { ALPHABET, SYMBOLS } from "./words";

import "./AlphabetIndex.css";

/**
 * Índice alfabético. Las letras sin palabras aparecen atenuadas y no se pueden pulsar.
 *
 * Usa botones y no enlaces con ancla: `HashRouter` interpretaría el ancla como otra página.
 *
 * @param {object} props Props del componente.
 * @param {string[]} props.available Letras con palabras visibles. `SYMBOLS` solo se muestra si está.
 * @param {(letter: string) => void} props.onSelect Recibe la letra pulsada.
 */
function AlphabetIndex({ available, onSelect }) {
  const letters = available.includes(SYMBOLS) ? [SYMBOLS, ...ALPHABET] : ALPHABET;

  return (
    <nav className="alphabet-index" aria-label="Índice alfabético">
      {letters.map((letter) => (
        <button
          key={letter}
          type="button"
          className="alphabet-index-letter"
          aria-label={letter === SYMBOLS ? "Ir a números y signos" : `Ir a la letra ${letter}`}
          disabled={!available.includes(letter)}
          onClick={() => onSelect(letter)}
        >
          {letter}
        </button>
      ))}
    </nav>
  );
}

export default AlphabetIndex;
