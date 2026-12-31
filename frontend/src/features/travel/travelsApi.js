import supabase from "../../services/supabaseClient";
import { getImageUrls, getStoragePath } from "../../utils/storageImages";

import { joinMonthYear } from "./date";
import { TRAVEL_NOT_FOUND } from "./travelErrors";

const BUCKET = "viajes";

// Suficiente para tener la página abierta un buen rato; al recargar se piden otros.
const IMAGE_URL_SECONDS = 8 * 60 * 60;

/**
 * Obtiene todos los viajes, sin un orden garantizado y con enlaces temporales a sus fotos.
 *
 * @return {Promise<object[]>} Filas de la tabla `Viajes`, con `fotos`: una lista de
 *   `{ imagen, imagenUrl }` en el orden de `imagenes`, con `imagenUrl` a `null` si no se puede mostrar.
 * @throws {Error} Si la consulta a Supabase falla.
 */
export async function fetchTravels() {
  const { data, error } = await supabase
    .from("Viajes")
    .select("*");

  if (error) throw error;

  const images = data.flatMap((travel) => travel.imagenes);
  const urls = await getImageUrls(images, BUCKET, (paths) =>
    supabase.storage.from(BUCKET).createSignedUrls(paths, IMAGE_URL_SECONDS)
  );
  const urlByImage = new Map(images.map((imagen, i) => [imagen, urls[i]]));

  return data.map((travel) => ({
    ...travel,
    fotos: travel.imagenes.map((imagen) => ({ imagen, imagenUrl: urlByImage.get(imagen) })),
  }));
}

/**
 * Sube una foto ya reducida, con un nombre propio: el original podría repetirse o llevar tildes,
 * que el almacenamiento no admite.
 *
 * @param {Blob} file Foto en JPEG.
 * @return {Promise<string>} URL que se guarda en el viaje para identificar el archivo.
 * @throws {Error} Si la subida falla.
 */
async function uploadPhoto(file) {
  // `crypto.randomUUID` no existe sin HTTPS, como al probar desde el móvil en la red local.
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: "image/jpeg" });

  if (error) throw error;

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/**
 * Borra del almacenamiento las fotos indicadas. Las que no son del bucket se ignoran.
 *
 * Si falla solo lo registra: lo único que queda son archivos sin uso.
 *
 * @param {string[]} images URLs guardadas en un viaje.
 */
async function removePhotos(images) {
  const paths = images.map((image) => getStoragePath(image, BUCKET)).filter(Boolean);
  if (paths.length === 0) return;

  try {
    const { error } = await supabase.storage.from(BUCKET).remove(paths);

    if (error) throw error;
  } catch (error) {
    console.error("Error removing photos:", error);
  }
}

/**
 * Crea un viaje o actualiza el que se está editando.
 *
 * Primero sube las fotos nuevas y al final borra las quitadas, para que un fallo nunca deje el viaje
 * con fotos rotas. Si no se guarda, borra las recién subidas; pero no cuando se pierde la conexión al
 * guardar, porque el viaje podría haberse guardado con ellas.
 *
 * @param {{nombre: string, mes: string, anio: string, descripcion: string}} fields Datos ya validados.
 * @param {{imagen?: string, file?: Blob}[]} photos Fotos en orden: las guardadas llevan `imagen` y las
 *   nuevas, `file`.
 * @param {object | null} currentTravel Viaje que se edita, o `null` para crear uno.
 * @throws {Error} Si falla la subida o el guardado, o con el código `TRAVEL_NOT_FOUND` si el viaje ya
 *   no existe: Supabase no da error al actualizar una fila que no está, así que se pide de vuelta.
 */
export async function saveTravel({ nombre, mes, anio, descripcion }, photos, currentTravel) {
  const uploaded = [];
  const imagenes = [];

  try {
    for (const photo of photos) {
      if (!photo.imagen) uploaded.push(await uploadPhoto(photo.file));
      imagenes.push(photo.imagen ?? uploaded.at(-1));
    }
  } catch (error) {
    await removePhotos(uploaded);
    throw error;
  }

  const row = { nombre, fecha: joinMonthYear(mes, anio), descripcion, imagenes };
  const { data, error } = currentTravel
    ? await supabase.from("Viajes").update(row).eq("id", currentTravel.id).select("id")
    : await supabase.from("Viajes").insert([row]).select("id");

  if (error) {
    // Con código, el servidor ha contestado que no. Sin él, no se sabe si se ha guardado.
    if (error.code) await removePhotos(uploaded);
    throw error;
  }
  if (data.length === 0) {
    await removePhotos(uploaded);
    throw Object.assign(new Error("El viaje ya no existe"), { code: TRAVEL_NOT_FOUND });
  }

  if (currentTravel) {
    await removePhotos(currentTravel.imagenes.filter((imagen) => !imagenes.includes(imagen)));
  }
}

/**
 * Elimina un viaje y después sus fotos. Si ya no existía no da error, porque el resultado es el mismo.
 *
 * Las fotos se toman de la fila borrada, que puede haber cambiado desde que se cargó la página.
 *
 * @param {string} id Id del viaje.
 * @throws {Error} Si el borrado del viaje falla.
 */
export async function deleteTravel(id) {
  const { data, error } = await supabase
    .from("Viajes")
    .delete()
    .eq("id", id)
    .select("imagenes");

  if (error) throw error;

  await removePhotos(data.flatMap((travel) => travel.imagenes));
}
