import supabase from "../../services/supabaseClient";

import { parsePgArray, toPgArray } from "./pgArray";

/**
 * Obtiene todas las recetas, con las etiquetas convertidas en array.
 *
 * @return {Promise<object[]>} Filas de la tabla `Recetas`.
 * @throws {Error} Si la consulta a Supabase falla.
 */
export async function fetchRecipes() {
  const { data, error } = await supabase
    .from("Recetas")
    .select("*");

  if (error) throw error;

  return data.map((r) => ({ ...r, etiquetas: parsePgArray(r.etiquetas) }));
}

/**
 * Sube una imagen al bucket `recetas`, con la fecha delante para no repetir nombres.
 *
 * @param {File} file Imagen elegida en el formulario.
 * @return {Promise<string>} URL pública de la imagen.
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
 * Crea o actualiza una receta, subiendo antes la imagen si se ha elegido una nueva.
 *
 * Al cambiar la imagen, la anterior no se borra del almacenamiento.
 *
 * @param {object} formData Datos enviados por `RecipeForm`.
 * @param {object | null} currentRecipe Receta que se edita, o `null` para crear una nueva.
 * @throws {Error} Si falla la subida de la imagen o el guardado.
 */
export async function saveRecipe(formData, currentRecipe) {
  const { imagenFile, ...fields } = formData;
  const imagen = imagenFile
    ? await uploadRecipeImage(imagenFile)
    : currentRecipe?.imagen || null;

  const row = { ...fields, imagen, etiquetas: toPgArray(fields.etiquetas) };

  const { error } = currentRecipe
    ? await supabase.from("Recetas").update(row).eq("id", currentRecipe.id)
    : await supabase.from("Recetas").insert([row]);

  if (error) throw error;
}

/**
 * Elimina una receta. No borra su imagen del almacenamiento.
 *
 * @param {number | string} id Identificador de la receta.
 * @throws {Error} Si el borrado falla.
 */
export async function deleteRecipe(id) {
  const { error } = await supabase
    .from("Recetas")
    .delete()
    .eq("id", id);

  if (error) throw error;
}
