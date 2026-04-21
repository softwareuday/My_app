import { useEffect, useState } from 'react';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);
  const toggle = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  return (
    <button onClick={toggle} className="theme-toggle">
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}