import { useCallback, useEffect, useMemo, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

import RecipeCard from "./RecipeCard";
import RecipeForm from "./RecipeForm";
import { deleteRecipe, fetchRecipes, saveRecipe } from "./recipesApi";

import "./Recipes.css";

/**
 * Página de recetas: listado, búsqueda, creación, edición y borrado.
 */
function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecipes = useMemo(() => {
    if (!searchQuery.trim()) return recipes;
    const q = searchQuery.toLowerCase();
    return recipes.filter((r) => {
      const matchTitle = r.titulo?.toLowerCase().includes(q);
      const matchTags = r.etiquetas?.some((tag) => tag.toLowerCase().includes(q));
      return matchTitle || matchTags;
    });
  }, [searchQuery, recipes]);

  /**
   * Recarga el listado y actualiza los estados de carga y error.
   *
   * @return {Promise<void>} Se resuelve al terminar, incluso si la carga falla.
   */
  const refreshRecipes = useCallback(() => {
    return fetchRecipes()
      .then((loadedRecipes) => {
        setRecipes(loadedRecipes);
        setError(null);
      })
      .catch((err) => {
        console.error("Error fetching recipes:", err);
        setError(err.message || "Error al cargar las recetas");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refreshRecipes();
  }, [refreshRecipes]);

  /**
   * Abre el formulario vacío.
   */
  const handleCreate = () => {
    setEditingRecipe(null);
    setShowForm(true);
  };

  /**
   * Abre el formulario con los datos de una receta.
   *
   * @param {object} recipe Receta que se va a editar.
   */
  const handleEdit = (recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  /**
   * Guarda la receta y, si todo va bien, cierra el formulario y recarga el listado.
   *
   * @param {object} formData Datos enviados por `RecipeForm`.
   */
  const handleFormSubmit = async (formData) => {
    try {
      await saveRecipe(formData, editingRecipe);

      setShowForm(false);
      setEditingRecipe(null);
      setError(null);
      refreshRecipes();
    } catch (err) {
      console.error("Recipe operation error:", err);
      setError(err.message || "Error al guardar la receta");
    }
  };

  /**
   * Cierra el formulario sin guardar.
   */
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingRecipe(null);
  };

  /**
   * Elimina una receta tras pedir confirmación.
   *
   * @param {object} recipe Receta que se va a eliminar.
   */
  const handleDelete = async (recipe) => {
    const confirmed = window.confirm("¿Eliminar esta receta?");
    if (!confirmed) return;

    try {
      await deleteRecipe(recipe);

      setError(null);
      refreshRecipes();
    } catch (err) {
      console.error("Error deleting recipe:", err);
      setError(err.message || "Error al eliminar la receta");
    }
  };

  if (loading) return null;

  return (
    <section className="recipes-page">
      <div className="recipes-header">
        <h1 className="page-title">¿Qué comemos esta semana?</h1>
        {error && (
          <p className="recipes-error">{error}</p>
        )}
        <button className="recipes-add-btn" onClick={handleCreate}>
          Añadir Receta
        </button>
      </div>

      <div className="recipes-search-wrapper">
        <FiSearch className="recipes-search-icon" />
        <input
          className="recipes-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar por título o etiqueta…"
        />
        {searchQuery && (
          <button className="recipes-search-clear" onClick={() => setSearchQuery("")}>
            <FiX />
          </button>
        )}
      </div>

      {showForm && (
        <RecipeForm
          recipe={editingRecipe}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}

      <div className="recipes-list">
        {filteredRecipes.length === 0 && !loading && (
          <p className="recipes-empty">No se encontraron recetas</p>
        )}
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
}

export default Recipes;
