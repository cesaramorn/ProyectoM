import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiPlus } from "react-icons/fi";

import AlphabetIndex from "./AlphabetIndex";
import DeleteWord from "./DeleteWord";
import WordEntry from "./WordEntry";
import WordForm from "./WordForm";
import WordToolbar from "./WordToolbar";
import { getWordErrorMessage } from "./wordErrors";
import { filterWords, groupWords } from "./words";
import { deleteWord, fetchWords, saveWord } from "./wordsApi";

import "./Dictionary.css";

/**
 * Página del diccionario: consulta, búsqueda, creación, edición y borrado de palabras.
 */
function Dictionary() {
  // `null` hasta la primera carga correcta, para no confundirlo con un diccionario vacío.
  const [words, setWords] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [query, setQuery] = useState("");
  const [author, setAuthor] = useState(null);
  // Ventana abierta: { type: "form" | "delete", word }, o `null`.
  const [dialog, setDialog] = useState(null);
  const addButtonRef = useRef(null);

  const groups = useMemo(
    () => groupWords(filterWords(words ?? [], { query, author })),
    [words, query, author],
  );
  const visibleCount = groups.reduce((total, group) => total + group.words.length, 0);

  /**
   * Carga las palabras. Si falla, conserva las que hubiera y muestra el error.
   *
   * @return {Promise<void>} Se resuelve al terminar, incluso si la carga falla.
   */
  const refreshWords = useCallback(() => {
    return fetchWords()
      .then((loadedWords) => {
        setWords(loadedWords);
        setLoadError(null);
      })
      .catch((error) => {
        console.error("Error loading words:", error);
        setLoadError(getWordErrorMessage(error));
      });
  }, []);

  useEffect(() => {
    refreshWords();
  }, [refreshWords]);

  /**
   * Quita la búsqueda y el filtro.
   */
  const clearCriteria = () => {
    setQuery("");
    setAuthor(null);
  };

  /**
   * Cierra la ventana abierta sin guardar.
   */
  const closeDialog = () => setDialog(null);

  /**
   * Guarda la palabra del formulario. Si falla, el error lo muestra el propio formulario.
   *
   * Al añadir se quitan los criterios, que podrían ocultar la palabra nueva.
   *
   * @param {object} fields Datos enviados por `WordForm`.
   */
  const handleSubmit = async (fields) => {
    try {
      await saveWord(fields, dialog.word?.id);
    } catch (error) {
      // Con respuesta del servidor, la lista puede estar anticuada: repetida o borrada en otro sitio.
      if (error.code) refreshWords();
      throw error;
    }

    if (!dialog.word) clearCriteria();
    closeDialog();
    refreshWords();
  };

  /**
   * Borra la palabra confirmada. Si falla, el error lo muestra la propia ventana.
   *
   * El foco pasa al botón de añadir porque el de borrar desaparece con la palabra.
   */
  const handleDelete = async () => {
    await deleteWord(dialog.word.id);

    closeDialog();
    await refreshWords();
    addButtonRef.current?.focus({ preventScroll: true });
  };

  /**
   * Lleva la página y el foco al grupo de una letra.
   *
   * @param {string} letter Letra elegida en el índice.
   */
  const goToLetter = (letter) => {
    const heading = document.getElementById(`dictionary-letter-${letter}`);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section className="dictionary">
      <header className="dictionary-header">
        <h1 className="page-title dictionary-title">Algunas de nuestras palabras...</h1>
        {words && (
          <button
            ref={addButtonRef}
            type="button"
            className="dictionary-button"
            onClick={() => setDialog({ type: "form", word: null })}
          >
            <FiPlus aria-hidden="true" />
            Añadir palabra
          </button>
        )}
      </header>

      {loadError && (
        <div className="dictionary-error" role="alert">
          <p className="dictionary-error-text">
            {words ? "La lista puede no estar al día. " : "No se han podido cargar las palabras. "}
            {loadError}
          </p>
          <button type="button" className="dictionary-link" onClick={refreshWords}>
            Reintentar
          </button>
        </div>
      )}

      {!words && !loadError && (
        <p className="dictionary-message" role="status">Cargando palabras…</p>
      )}

      {words?.length === 0 && (
        <p className="dictionary-message">
          El diccionario está vacío. ¡Añade la primera palabra!
        </p>
      )}

      {words?.length > 0 && (
        <div className="dictionary-sheet">
          <WordToolbar
            query={query}
            author={author}
            onQueryChange={setQuery}
            onAuthorChange={setAuthor}
          />
          <AlphabetIndex available={groups.map((group) => group.letter)} onSelect={goToLetter} />
          <p className="dictionary-count" role="status">
            {visibleCount === 1 ? "1 palabra" : `${visibleCount} palabras`}
          </p>

          {groups.map((group) => (
            <section key={group.letter} className="dictionary-group">
              <h2
                id={`dictionary-letter-${group.letter}`}
                className="dictionary-letter"
                tabIndex={-1}
              >
                {group.letter}
              </h2>
              <div className="dictionary-entries">
                {group.words.map((word) => (
                  <WordEntry
                    key={word.id}
                    word={word}
                    onEdit={() => setDialog({ type: "form", word })}
                    onDelete={() => setDialog({ type: "delete", word })}
                  />
                ))}
              </div>
            </section>
          ))}

          {visibleCount === 0 && (
            <div className="dictionary-empty">
              <p className="dictionary-message">No hay ninguna palabra que coincida.</p>
              <button type="button" className="dictionary-link" onClick={clearCriteria}>
                Ver todas las palabras
              </button>
            </div>
          )}
        </div>
      )}

      {dialog?.type === "form" && (
        <WordForm
          word={dialog.word}
          words={words}
          onSubmit={handleSubmit}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === "delete" && (
        <DeleteWord word={dialog.word} onConfirm={handleDelete} onClose={closeDialog} />
      )}
    </section>
  );
}

export default Dictionary;
