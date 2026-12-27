import supabase from "../../services/supabaseClient";
import { addImageUrls, getStoragePath } from "../../utils/storageImages";

import { parsePgArray, toPgArray } from "./pgArray";

// Suficiente para tener la página abierta un buen rato; al recargar se piden otros.
const IMAGE_URL_SECONDS = 8 * 60 * 60;

/**
 * Obtiene todas las recetas, con las etiquetas en array y un enlace temporal a su foto.
 *
 * @return {Promise<object[]>} Filas de la tabla `Recetas`, con `imagenUrl`.
 * @throws {Error} Si la consulta a Supabase falla.
 */
export async function fetchRecipes() {
  const { data, error } = await supabase
    .from("Recetas")
    .select("*");

  if (error) throw error;

  const recipes = data.map((r) => ({ ...r, etiquetas: parsePgArray(r.etiquetas) }));

  return addImageUrls(recipes, "recetas", (paths) =>
    supabase.storage.from("recetas").createSignedUrls(paths, IMAGE_URL_SECONDS)
  );
}

/**
 * Sube una imagen al bucket `recetas`, con la fecha delante para no repetir nombres.
 *
 * @param {File} file Imagen elegida en el formulario.
 * @return {Promise<string>} URL que se guarda en la receta para identificar el archivo.
 * @throws {Error} Si la subida falla.
 */
async function uploadRecipeImage(file) {
  const filePath = `${Date.now()}_${file.name}`;

  const { error } = await supabase.storage
    .from("recetas")
    .upload(filePath, file);

  if (error) throw error;

  const { data } = supabase.storage
    .from("recetas")
    .getPublicUrl(filePath);

  return data.publicUrl;
}

/**
 * Borra del almacenamiento la foto de una receta, si la tiene.
 *
 * Si falla solo lo registra: la receta ya está guardada o eliminada, y lo único que queda es un
 * archivo sin uso.
 *
 * @param {string | null | undefined} imagen URL guardada en la receta.
 */
async function removeRecipeImage(imagen) {
  const path = getStoragePath(imagen, "recetas");
  if (!path) return;

  try {
    const { error } = await supabase.storage.from("recetas").remove([path]);

    if (error) throw error;
  } catch (error) {
    console.error("Error removing image:", error);
  }
}

/**
 * Crea o actualiza una receta, subiendo antes la imagen si se ha elegido una nueva.
 *
 * La foto anterior se borra al final, para que un fallo nunca deje la receta sin foto. Si no se
 * puede guardar, se borra la que se acaba de subir.
 *
 * @param {object} formData Datos enviados por `RecipeForm`.
 * @param {object | null} currentRecipe Receta que se edita, o `null` para crear una nueva.
 * @throws {Error} Si falla la subida de la imagen o el guardado.
 */
export async function saveRecipe(formData, currentRecipe) {
  const { imagenFile, ...fields } = formData;
  const newImage = imagenFile ? await uploadRecipeImage(imagenFile) : null;
  const imagen = newImage || currentRecipe?.imagen || null;

  const row = { ...fields, imagen, etiquetas: toPgArray(fields.etiquetas) };

  const { error } = currentRecipe
    ? await supabase.from("Recetas").update(row).eq("id", currentRecipe.id)
    : await supabase.from("Recetas").insert([row]);

  if (error) {
    await removeRecipeImage(newImage);
    throw error;
  }

  if (newImage) await removeRecipeImage(currentRecipe?.imagen);
}

/**
 * Elimina una receta y después su foto.
 *
 * @param {object} recipe Receta que se va a eliminar.
 * @throws {Error} Si el borrado falla.
 */
export async function deleteRecipe(recipe) {
  const { error } = await supabase
    .from("Recetas")
    .delete()
    .eq("id", recipe.id);

  if (error) throw error;

  await removeRecipeImage(recipe.imagen);
}
