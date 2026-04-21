import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo" onClick={closeMenu}>Uday Kothi</Link>
          <button 
            className={`navbar-menu-btn ${isMenuOpen ? 'active' : ''}`} 
            onClick={toggleMenu}
            aria-label="Menu"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
          <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
            <NavLink to="/" onClick={closeMenu}>Home</NavLink>
            <NavLink to="/about" onClick={closeMenu}>About</NavLink>
            <NavLink to="/projects" onClick={closeMenu}>Projects</NavLink>
            <NavLink to="/insights" onClick={closeMenu}>Insights</NavLink>
            <NavLink to="/resume" onClick={closeMenu}>Resume</NavLink>
            <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}