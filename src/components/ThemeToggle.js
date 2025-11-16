// frontend/src/components/ThemeToggle.js
import React from 'react';

export default function ThemeToggle({ theme, setTheme }) {
  const toggle = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  return (
    <button
      onClick={toggle}
      className="px-3 py-1 rounded border dark:border-gray-700"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}
