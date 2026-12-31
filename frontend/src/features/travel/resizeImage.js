const MAX_SIDE = 1600;
const JPEG_QUALITY = 0.82;

/**
 * Calcula el tamaño de una foto para que no supere un máximo, sin deformarla ni ampliarla.
 *
 * @param {number} width Ancho original.
 * @param {number} height Alto original.
 * @param {number} [maxSide] Máximo del lado mayor, en píxeles.
 * @return {{width: number, height: number}} Tamaño final, de al menos un píxel por lado.
 */
export function fitSize(width, height, maxSide = MAX_SIDE) {
  const scale = Math.min(1, maxSide / Math.max(width, height));

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

/**
 * Reduce una foto antes de subirla. Al redibujarla, el archivo pierde también sus metadatos, como la
 * ubicación donde se hizo.
 *
 * Siempre genera un JPEG, porque Safari no sabe crear WebP: las zonas transparentes quedan en blanco
 * y las animaciones, en su primera imagen.
 *
 * @param {File} file Foto elegida.
 * @return {Promise<Blob>} Foto reducida.
 * @throws {Error} Si el navegador no puede leer el archivo.
 */
export async function resizeImage(file) {
  // La orientación del archivo se aplica aquí: el JPEG nuevo ya no la lleva.
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const { width, height } = fitSize(bitmap.width, bitmap.height);
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  const context = canvas.getContext("2d");

  context.fillStyle = "white";
  context.fillRect(0, 0, width, height);
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise((resolve) => {
    canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY);
  });

  if (!blob) throw new Error("No se ha podido reducir la imagen");

  return blob;
}
