import { useState } from 'react';
import categories from '../data/categories';

export default function CategoryBrowser({ selectedIngredients, onToggle }) {
  const [openCategory, setOpenCategory] = useState(null);

  const toggle = (name) => setOpenCategory((prev) => (prev === name ? null : name));

  return (
    <div className="category-browser">
      <p className="browser-hint">Or browse by category to add ingredients:</p>

      <div className="accordion">
        {categories.map((cat) => {
          const isOpen = openCategory === cat.name;
          const selectedCount = cat.items.filter((i) => selectedIngredients.includes(i)).length;

          return (
            <div key={cat.name} className={`accordion-item ${isOpen ? 'open' : ''}`}>
              <button className="accordion-header" onClick={() => toggle(cat.name)}>
                <span className="accordion-label">
                  {cat.emoji} {cat.name}
                  {selectedCount > 0 && (
                    <span className="accordion-badge">{selectedCount}</span>
                  )}
                </span>
                <span className="accordion-arrow">{isOpen ? '▲' : '▼'}</span>
              </button>

              {isOpen && (
                <div className="accordion-body">
                  {cat.items.map((item) => {
                    const isSelected = selectedIngredients.includes(item);
                    return (
                      <button
                        key={item}
                        className={`chip ${isSelected ? 'chip-selected' : 'chip-unselected'}`}
                        onClick={() => onToggle(item)}
                      >
                        {isSelected && <span className="chip-check">✓ </span>}
                        {item}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
