import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, onNavigate }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <div className="logo" onClick={() => onNavigate('home')}>
          <span className="logo-text">DarkMode</span>
        </div>

        <ul className="nav-links">
          {navLinks.map(link => (
            <li key={link.id}>
              <button
                className={`nav-link ${activePage === link.id ? 'active' : ''}`}
                onClick={() => onNavigate(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button 
            className={`theme-switch ${theme}`} 
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <span className="switch-slider"></span>
            <span className="switch-icons">
              <span className="switch-icon">☀️</span>
              <span className="switch-icon">🌙</span>
            </span>
          </button>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(link => (
            <button
              key={link.id}
              className={`mobile-link ${activePage === link.id ? 'active' : ''}`}
              onClick={() => {
                onNavigate(link.id);
                setMenuOpen(false);
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}