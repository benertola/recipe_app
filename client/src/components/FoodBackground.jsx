import { useEffect, useRef } from 'react';

const EMOJIS = ['🥦', '🫒', '🍗', '🥕', '🍅', '🧄', '🥚', '🌽', '🍋', '🥩', '🧅', '🍄', '🫑', '🥑', '🍳'];

export default function FoodBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const items = [];

    for (let i = 0; i < 18; i++) {
      const el = document.createElement('span');
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      el.className = 'food-drop';

      const left = Math.random() * 100;
      const duration = 8 + Math.random() * 12;
      const delay = Math.random() * 10;
      const size = 1.2 + Math.random() * 1.4;
      const rotation = Math.random() * 360;

      el.style.cssText = `
        left: ${left}%;
        animation-duration: ${duration}s;
        animation-delay: -${delay}s;
        font-size: ${size}rem;
        --rot: ${rotation}deg;
      `;

      container.appendChild(el);
      items.push(el);
    }

    return () => items.forEach((el) => el.remove());
  }, []);

  return <div ref={containerRef} className="food-bg" aria-hidden="true" />;
}
