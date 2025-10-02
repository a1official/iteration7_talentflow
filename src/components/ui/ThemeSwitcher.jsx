import React, { useEffect, useState, useCallback } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons'; // Assuming light/dark mode for simplicity
import './ThemeSwitcher.css'

const themes = [
  { id: 'ocean', name: 'Ocean', colors: ['#0ea5e9', '#0369a1'] },
  { id: 'sunset', name: 'Sunset', colors: ['#f59e0b', '#ef4444'] },
  { id: 'forest', name: 'Forest', colors: ['#22c55e', '#14532d'] },
  { id: 'midnight', name: 'Midnight', colors: ['#0f172a', '#1e293b'] },
  { id: 'orchid', name: 'Orchid', colors: ['#a855f7', '#6b21a8'] },
  { id: 'solar', name: 'Solar', colors: ['#fbbf24', '#f59e0b'] },
  { id: 'slate', name: 'Slate', colors: ['#64748b', '#334155'] },
]

export default function ThemeSwitcher() {
  const [currentThemeIndex, setCurrentThemeIndex] = useState(() => {
    const savedThemeId = localStorage.getItem('tf_theme');
    const index = themes.findIndex(t => t.id === savedThemeId);
    return index !== -1 ? index : 0; // Default to first theme if not found
  });

  const applyTheme = useCallback((themeId) => {
    document.body.classList.remove(
      ...themes.map(t => `theme-${t.id}`)
    );
    document.body.classList.add(`theme-${themeId}`);
  }, []);

  useEffect(() => {
    applyTheme(themes[currentThemeIndex].id);
    localStorage.setItem('tf_theme', themes[currentThemeIndex].id);
  }, [currentThemeIndex, applyTheme]);

  const handleToggleTheme = () => {
    setCurrentThemeIndex((prevIndex) => (prevIndex + 1) % themes.length);
  };

  const currentTheme = themes[currentThemeIndex];

  return (
    <button
      type="button"
      className="theme-switcher-button"
      onClick={handleToggleTheme}
      aria-label={`Switch theme to ${themes[(currentThemeIndex + 1) % themes.length].name}`}
      title={`Current theme: ${currentTheme.name}`}
      style={{
        background: `linear-gradient(135deg, ${currentTheme.colors[0]}, ${currentTheme.colors[1]})`,
        color: 'white', // Ensure text is visible on colored background
      }}
    >
      <FontAwesomeIcon icon={currentTheme.id === 'midnight' || currentTheme.id === 'slate' ? faMoon : faSun} aria-hidden="true" />
      <span>{currentTheme.name}</span>
    </button>
  );
}
