import { useState, useRef, useEffect } from 'react';
import categories from '../data/categories';

const ALL_INGREDIENTS = [...new Set(categories.flatMap((c) => c.items))].sort();

export default function IngredientSearch({ selectedIngredients, onAdd, onRemove }) {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const containerRef = useRef(null);

  const handleInput = (val) => {
    setInput(val);
    if (val.trim().length < 1) {
      setSuggestions([]);
      return;
    }
    const lower = val.toLowerCase();
    setSuggestions(
      ALL_INGREDIENTS.filter((ing) => ing.toLowerCase().includes(lower)).slice(0, 6)
    );
  };

  const addItem = (item) => {
    const alreadyAdded = selectedIngredients.some(
      (i) => i.toLowerCase() === item.toLowerCase()
    );
    if (!alreadyAdded) onAdd(item);
    setInput('');
    setSuggestions([]);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') {
      if (suggestions.length > 0) {
        addItem(suggestions[0]);
      } else if (input.trim()) {
        // Capitalize first letter of each word for free-typed entries
        const normalized = input.trim().replace(/\b\w/g, (c) => c.toUpperCase());
        addItem(normalized);
      }
    } else if (e.key === 'Escape') {
      setSuggestions([]);
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="ingredient-search" ref={containerRef}>
      <div className="search-row" style={{ position: 'relative' }}>
        <input
          type="text"
          placeholder="Type an ingredient and press Enter..."
          value={input}
          onChange={(e) => handleInput(e.target.value)}
          onKeyDown={handleKey}
          className="search-input"
          autoComplete="off"
        />
        <button
          onClick={() => {
            if (input.trim()) {
              const normalized = input.trim().replace(/\b\w/g, (c) => c.toUpperCase());
              addItem(normalized);
            }
          }}
          className="btn-add"
          disabled={!input.trim()}
        >
          Add
        </button>

        {suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map((s) => {
              const alreadyAdded = selectedIngredients.some(
                (i) => i.toLowerCase() === s.toLowerCase()
              );
              return (
                <li
                  key={s}
                  className={`suggestion-item ${alreadyAdded ? 'suggestion-added' : ''}`}
                  onMouseDown={() => !alreadyAdded && addItem(s)}
                >
                  {s}
                  {alreadyAdded && <span className="suggestion-tag">added</span>}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {selectedIngredients.length > 0 && (
        <div className="selected-chips">
          {selectedIngredients.map((ing) => (
            <span key={ing} className="chip chip-selected">
              {ing}
              <button onClick={() => onRemove(ing)} className="chip-remove" aria-label={`Remove ${ing}`}>
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
