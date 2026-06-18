import { useState } from 'react';
import IngredientSearch from './components/IngredientSearch';
import CategoryBrowser from './components/CategoryBrowser';
import RecipeCard from './components/RecipeCard';
import FoodBackground from './components/FoodBackground';
import './App.css';

export default function App() {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addIngredient = (item) => {
    setIngredients((prev) => (prev.includes(item) ? prev : [...prev, item]));
  };

  const removeIngredient = (item) => {
    setIngredients((prev) => prev.filter((i) => i !== item));
  };

  const toggleIngredient = (item) => {
    setIngredients((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const findRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients }),
      });
      if (!res.ok) throw new Error('Server error');
      const data = await res.json();
      setRecipes(data.recipes);
    } catch {
      setError('Something went wrong. Make sure the server is running and your API key is set.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setRecipes(null);
    setIngredients([]);
    setError(null);
  };

  if (recipes) {
    return (
      <>
        <FoodBackground />
        <div className="app">
          <header className="app-header">
            <h1>Recipe Ideas</h1>
            <p className="subtitle">Based on your {ingredients.length} ingredient{ingredients.length !== 1 ? 's' : ''}</p>
          </header>
          <main className="results">
            {recipes.map((recipe, i) => (
              <RecipeCard key={i} recipe={recipe} index={i} />
            ))}
          </main>
          <div className="reset-row">
            <button className="btn-reset" onClick={reset}>← Start Over</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <FoodBackground />
      <div className="app">
        <header className="app-header">
          <h1>What Can I Cook?</h1>
          <p className="subtitle">Add the ingredients you have and we'll figure out the recipes for you.</p>
        </header>

        <main className="input-screen">
          <IngredientSearch
            selectedIngredients={ingredients}
            onAdd={addIngredient}
            onRemove={removeIngredient}
          />

          <CategoryBrowser
            selectedIngredients={ingredients}
            onToggle={toggleIngredient}
          />

          {error && <p className="error-msg">{error}</p>}

          <div className="find-row">
            <button
              className="btn-find"
              onClick={findRecipes}
              disabled={ingredients.length === 0 || loading}
            >
              {loading ? 'Finding recipes...' : 'Find Recipes →'}
            </button>
            {ingredients.length > 0 && (
              <span className="ingredient-count">
                {ingredients.length} ingredient{ingredients.length !== 1 ? 's' : ''} selected
              </span>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
