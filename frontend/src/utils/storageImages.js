/**
 * Obtiene la ruta de un archivo dentro de su bucket a partir de la URL guardada en la tabla.
 *
 * Las tablas guardan la URL pública completa. Con los buckets privados esa dirección ya no abre
 * la foto, pero sigue indicando de qué archivo se trata.
 *
 * @param {string | null | undefined} url URL guardada en la columna `imagen`.
 * @param {string} bucket Nombre del bucket.
 * @return {string | null} Ruta del archivo, o `null` si la URL no es de ese bucket.
 */
export function getStoragePath(url, bucket) {
  const marker = `/storage/v1/object/public/${bucket}/`;
  const start = url?.indexOf(marker) ?? -1;

  if (start === -1) return null;

  const path = url.slice(start + marker.length).split("?")[0];

  try {
    return decodeURIComponent(path) || null;
  } catch {
    return path;
  }
}

/**
 * Añade a cada fila `imagenUrl`, la dirección con la que se puede mostrar su foto.
 *
 * `imagen` no se toca porque es lo que se vuelve a guardar al editar: un enlace temporal
 * guardado dejaría de funcionar al caducar. Las imágenes ajenas al bucket se muestran tal cual.
 * Si no se consigue algún enlace, esa fila queda sin foto y el resto se muestra igual.
 *
 * @param {object[]} rows Filas con la columna `imagen`.
 * @param {string} bucket Nombre del bucket.
 * @param {(paths: string[]) => Promise<{data: object[] | null, error: Error | null}>} sign
 *   Pide a Supabase los enlaces temporales de varias rutas a la vez.
 * @return {Promise<object[]>} Copia de las filas con `imagenUrl`, que es `null` si no hay foto.
 */
export async function addImageUrls(rows, bucket, sign) {
  const paths = rows.map((row) => getStoragePath(row.imagen, bucket));
  const uniquePaths = [...new Set(paths.filter(Boolean))];
  const signedUrls = new Map();

  if (uniquePaths.length > 0) {
    try {
      const { data, error } = await sign(uniquePaths);

      if (error) throw error;

      data.forEach((item) => signedUrls.set(item.path, item.signedUrl));
    } catch (error) {
      console.error("Error signing images:", error);
    }
  }

  return rows.map((row, i) => ({
    ...row,
    imagenUrl: (paths[i] ? signedUrls.get(paths[i]) : row.imagen) || null,
  }));
}
