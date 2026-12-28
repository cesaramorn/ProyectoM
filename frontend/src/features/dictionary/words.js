/** Autores posibles. Son los mismos que admite la restricción de la tabla `Palabras`. */
export const AUTHORS = ["Mónica", "César"];

export const ALPHABET = [..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"];

/** Grupo de las palabras que no empiezan por una letra del alfabeto. */
export const SYMBOLS = "#";

export const DUPLICATE_MESSAGE = "Esa palabra ya está en el diccionario.";

/**
 * Prepara un texto para buscar, sin mayúsculas ni tildes.
 *
 * También convierte la Ñ en N, así que no sirve para agrupar por letra.
 *
 * @param {string | null | undefined} text Texto original.
 * @return {string} Texto normalizado; vacío si no hay.
 */
function normalizeText(text) {
  return (text ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/**
 * Quita los espacios sobrantes de una palabra.
 *
 * Además une cada letra con su tilde (NFC): hay teclados que las envían separadas, y dos palabras
 * iguales a la vista se guardarían como distintas.
 *
 * @param {string} word Palabra tal como se ha escrito.
 * @return {string} Palabra lista para guardar.
 */
function cleanWord(word) {
  return word.normalize("NFC").trim().replace(/\s+/g, " ");
}

/**
 * Obtiene la letra del diccionario a la que pertenece una palabra.
 *
 * @param {string} word Palabra.
 * @return {string} Letra en mayúscula y sin tilde, o `SYMBOLS`.
 */
export function getInitial(word) {
  const first = cleanWord(word).charAt(0).toUpperCase();
  // Antes de quitar tildes: al hacerlo, la Ñ se convertiría en N.
  if (first === "Ñ") return first;

  const letter = normalizeText(first).toUpperCase();
  return ALPHABET.includes(letter) ? letter : SYMBOLS;
}

/**
 * Agrupa las palabras por letra, en orden alfabético español.
 *
 * @param {object[]} words Filas de la tabla `Palabras`, en cualquier orden. No se modifican.
 * @return {{letter: string, words: object[]}[]} Solo los grupos con palabras; `SYMBOLS`, el primero.
 */
export function groupWords(words) {
  const sorted = [...words].sort((a, b) => a.palabra.localeCompare(b.palabra, "es"));

  return [SYMBOLS, ...ALPHABET]
    .map((letter) => ({
      letter,
      words: sorted.filter((word) => getInitial(word.palabra) === letter),
    }))
    .filter((group) => group.words.length > 0);
}

/**
 * Filtra las palabras por texto y por autor; se deben cumplir los dos criterios.
 *
 * @param {object[]} words Filas de la tabla `Palabras`.
 * @param {{query: string, author: string | null}} criteria Texto que se busca en la palabra y la
 *   definición, y autor, o `null` para cualquiera.
 * @return {object[]} Palabras que cumplen los criterios.
 */
export function filterWords(words, { query, author }) {
  const text = normalizeText(query).trim();

  return words.filter((word) => {
    if (author && word.autor !== author) return false;

    return normalizeText(word.palabra).includes(text)
      || normalizeText(word.definicion).includes(text);
  });
}

/**
 * Limpia los datos del formulario antes de validarlos y guardarlos.
 *
 * @param {{palabra: string, definicion: string, autor: string}} fields Datos escritos.
 * @return {{palabra: string, definicion: string, autor: string}} Datos sin espacios sobrantes. La
 *   definición conserva sus saltos de línea.
 */
export function cleanFields({ palabra, definicion, autor }) {
  return { palabra: cleanWord(palabra), definicion: definicion.trim(), autor };
}

/**
 * Comprueba los datos de una palabra ya limpios.
 *
 * Las repetidas se comparan como en el índice único de la tabla: sin mayúsculas, pero con tildes,
 * porque «papa» y «papá» son palabras distintas.
 *
 * @param {{palabra: string, definicion: string, autor: string}} fields Resultado de `cleanFields`.
 * @param {object[]} words Palabras que ya están en el diccionario.
 * @param {string} [currentId] Id de la palabra que se edita, para no compararla consigo misma.
 * @return {{palabra?: string, definicion?: string, autor?: string}} Mensaje de cada campo con error;
 *   vacío si todo es correcto.
 */
export function validateWord({ palabra, definicion, autor }, words, currentId) {
  const errors = {};
  const isDuplicate = words.some((word) =>
    word.id !== currentId && cleanWord(word.palabra).toLowerCase() === palabra.toLowerCase()
  );

  if (!palabra) errors.palabra = "Escribe la palabra.";
  else if (isDuplicate) errors.palabra = DUPLICATE_MESSAGE;

  if (!definicion) errors.definicion = "Escribe la definición.";
  if (!AUTHORS.includes(autor)) errors.autor = "Elige de quién es la palabra.";

  return errors;
}
