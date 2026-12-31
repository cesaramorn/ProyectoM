import { useState } from "react";

import { getImageError, IMAGE_TYPES } from "../../utils/imageFile";

import "./RecipeForm.css";

/**
 * Formulario modal para crear o editar una receta.
 *
 * Los valores iniciales se leen solo al montarse: si `recipe` cambia con el formulario
 * abierto, los campos no se actualizan.
 *
 * @param {object} props Props del componente.
 * @param {object | null} props.recipe Receta que se edita, o `null` para crear una nueva.
 * @param {(formData: object) => void} props.onSubmit Recibe los datos del formulario, con la
 *   imagen nueva sin subir en `imagenFile`.
 * @param {() => void} props.onCancel Se llama al cancelar o al pulsar fuera del formulario.
 */
function RecipeForm({ recipe, onSubmit, onCancel }) {
  const isEditing = Boolean(recipe);

  const [titulo, setTitulo] = useState(recipe?.titulo ?? "");
  const [descripcion, setDescripcion] = useState(recipe?.descripcion ?? "");
  const [imagenFile, setImagenFile] = useState(null);
  const [imagenPreview, setImagenPreview] = useState(recipe?.imagenUrl ?? "");
  const [imagenError, setImagenError] = useState(null);
  const [tiempo, setTiempo] = useState(recipe?.tiempo ?? "");
  const [ingredientes, setIngredientes] = useState(recipe?.ingredientes?.join("\n") ?? "");
  const [preparacion, setPreparacion] = useState(recipe?.preparacion?.join("\n") ?? "");
  const [tagInput, setTagInput] = useState("");
  const [etiquetas, setEtiquetas] = useState(recipe?.etiquetas ?? []);

  /**
   * Guarda la imagen elegida y genera su vista previa, o explica por qué no se puede usar.
   *
   * Libera la vista previa anterior para que el navegador no la retenga en memoria.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e Evento del selector de archivos.
   */
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileError = getImageError(file);
    setImagenError(fileError);
    if (fileError) {
      // El selector se queda vacío y se mantiene la imagen que hubiera antes.
      e.target.value = "";
      return;
    }

    if (imagenPreview && imagenPreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagenPreview);
    }
    setImagenFile(file);
    setImagenPreview(URL.createObjectURL(file));
  };

  /**
   * Añade la etiqueta escrita al pulsar Enter o coma, si no está repetida.
   *
   * Elimina las comas porque `toPgArray` las usa como separador.
   *
   * @param {React.KeyboardEvent<HTMLInputElement>} e Evento de teclado.
   */
  const handleTagKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().replace(/,/g, "");
      if (tag && !etiquetas.includes(tag)) {
        setEtiquetas([...etiquetas, tag]);
      }
      setTagInput("");
    }
  };

  /**
   * Quita una etiqueta de la lista.
   *
   * @param {number} index Posición de la etiqueta.
   */
  const removeTag = (index) => {
    setEtiquetas(etiquetas.filter((_, i) => i !== index));
  };

  /**
   * Normaliza los campos y los envía al componente padre.
   *
   * Los ingredientes y los pasos se separan por líneas, y las líneas vacías se descartan.
   *
   * @param {React.FormEvent<HTMLFormElement>} e Evento de envío.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      imagenFile,
      tiempo: Number(tiempo) || null,
      ingredientes: ingredientes.split("\n").filter(Boolean),
      preparacion: preparacion.split("\n").filter(Boolean),
      etiquetas,
    });
  };

  return (
    <div className="recipe-form-overlay" onClick={onCancel}>
      <form className="recipe-form" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2 className="recipe-form-title">
          {isEditing ? "Editar receta" : "Nueva receta"}
        </h2>

        <div className="recipe-form-field">
          <label className="recipe-form-label">Título *</label>
          <input
            className="recipe-form-input"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
            placeholder="Nombre de la receta"
          />
        </div>

        <div className="recipe-form-field">
          <label className="recipe-form-label">Descripción</label>
          <input
            className="recipe-form-input"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Breve descripción"
          />
        </div>

        <div className="recipe-form-field">
          <label className="recipe-form-label">Imagen</label>
          {imagenPreview && (
            <img
              className="recipe-form-image-preview"
              src={imagenPreview}
              alt="Vista previa"
            />
          )}
          <input
            className="recipe-form-input"
            type="file"
            accept={IMAGE_TYPES.join(",")}
            onChange={handleFileChange}
          />
          {imagenError && <p className="recipe-form-error">{imagenError}</p>}
        </div>

        <div className="recipe-form-field">
          <label className="recipe-form-label">Tiempo de preparación (minutos)</label>
          <input type="number"
            className="recipe-form-input"
            value={tiempo}
            onChange={(e) => setTiempo(e.target.value)}
          />
        </div>

        <div className="recipe-form-field">
          <label className="recipe-form-label">Etiquetas</label>
          <input
            className="recipe-form-input"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Escribe y pulsa Enter para añadir"
          />
          {etiquetas.length > 0 && (
            <div className="recipe-form-tag-list">
              {etiquetas.map((tag, i) => (
                <span key={i} className="recipe-form-tag-chip">
                  {tag}
                  <button
                    type="button"
                    className="recipe-form-tag-remove"
                    onClick={() => removeTag(i)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="recipe-form-field">
          <label className="recipe-form-label">Ingredientes</label>
          <textarea
            className="recipe-form-textarea"
            value={ingredientes}
            onChange={(e) => setIngredientes(e.target.value)}
            placeholder="Un ingrediente por línea"
            rows={5}
          />
        </div>

        <div className="recipe-form-field">
          <label className="recipe-form-label">Preparación</label>
          <textarea
            className="recipe-form-textarea"
            value={preparacion}
            onChange={(e) => setPreparacion(e.target.value)}
            placeholder="Paso a paso, un paso por línea"
            rows={6}
          />
        </div>

        <div className="recipe-form-actions">
          <button type="button" className="recipe-form-cancel" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="recipe-form-submit">
            {isEditing ? "Guardar" : "Crear"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RecipeForm;
