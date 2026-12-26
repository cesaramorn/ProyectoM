import { useEffect, useState } from "react";

import WordCard from "./WordCard";
import { fetchWords } from "./wordsApi";

import "./Dictionary.css";

/**
 * Página del diccionario, con las palabras en orden alfabético.
 */
function Dictionary() {
  const [words, setWords] = useState([]);

  useEffect(() => {
    /**
     * Carga las palabras y las ordena. Si falla, solo lo registra en la consola.
     */
    async function loadWords() {
      try {
        const loadedWords = await fetchWords();

        setWords(loadedWords.sort((a, b) => a.palabra.localeCompare(b.palabra)));
      } catch (error) {
        console.error("Error loading words:", error);
      }
    }

    loadWords();
  }, []);

  return (
    <section className="dictionary">
      <h1 className="page-title">
        Algunas de nuestras palabras...
      </h1>

      {words.map((word) => (
        <WordCard
          key={word.id}
          word={word.palabra}
          definition={word.definicion}
          author={word.autor}
        />
      ))}
    </section>
  );
}

export default Dictionary;