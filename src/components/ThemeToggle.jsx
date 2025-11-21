import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

const ThemeToggle = ({ isDarkMode, onToggleTheme }) => (
  <button
    className="theme-toggle"
    onClick={onToggleTheme}
    title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    aria-label="Toggle dark/light theme"
    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.3em', marginLeft: '0.5em' }}
  >
    {isDarkMode ? <FaSun /> : <FaMoon />}
  </button>
);

export default ThemeToggle; 