// Deben coincidir con los límites de los buckets (`supabase/migrations/`).
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

/**
 * Comprueba si una imagen se puede subir.
 *
 * El almacenamiento también lo comprueba, pero sus mensajes están en inglés y llegarían después
 * de esperar a la subida.
 *
 * @param {File} file Archivo elegido.
 * @return {string | null} Motivo por el que no se puede subir, o `null` si es válida.
 */
export function getImageError(file) {
  if (!IMAGE_TYPES.includes(file.type)) {
    return "La imagen debe ser JPG, PNG, WebP, GIF o AVIF.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "La imagen no puede ocupar más de 8 MB.";
  }

  return null;
}
