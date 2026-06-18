export default function RecipeCard({ recipe, index }) {
  return (
    <div className="recipe-card">
      <div className="recipe-header">
        <span className="recipe-number">{index + 1}</span>
        <h2 className="recipe-name">{recipe.name}</h2>
      </div>

      <div className="recipe-section">
        <h3>Ingredients you'll use</h3>
        <div className="recipe-ingredients">
          {recipe.usedIngredients.map((ing) => (
            <span key={ing} className="chip chip-selected">{ing}</span>
          ))}
        </div>
      </div>

      <div className="recipe-section">
        <h3>Steps</h3>
        <ol className="recipe-steps">
          {recipe.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
