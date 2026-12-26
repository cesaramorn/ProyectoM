/**
 * Convierte un array de Postgres en un array de JavaScript.
 *
 * Admite un array, el formato `{a,b}` o un JSON. No interpreta comillas ni comas
 * escapadas dentro de `{a,b}`.
 *
 * @param {unknown} value Valor recibido de Supabase.
 * @return {string[]} Elementos, o un array vacío si el formato no se reconoce.
 */
export const parsePgArray = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    if (value.startsWith("{") && value.endsWith("}")) {
      return value.slice(1, -1).split(",").filter(Boolean);
    }
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch { /* not JSON */ }
  }
  return [];
};

/**
 * Convierte un array de JavaScript al formato `{a,b}` de Postgres.
 *
 * No escapa comas, comillas ni llaves: los elementos no deben contenerlas.
 *
 * @param {string[]} array Elementos que se van a guardar.
 * @return {string} Texto en formato `{a,b}`; `{}` si está vacío.
 */
export const toPgArray = (array) => {
  if (!Array.isArray(array) || array.length === 0) return "{}";
  return `{${array.join(",")}}`;
};
