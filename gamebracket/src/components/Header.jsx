import './Header.css';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/crear', label: '🎮 Crear Torneo' },
    { path: '/organizador-torneos-gaming', label: 'Info' },
  ];

  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">⚔️</span>
          <span className="header__logo-text">
            Game<span className="text-gradient">Bracket</span>
          </span>
        </Link>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`header__link ${location.pathname === link.path ? 'header__link--active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link to="/crear" className="header__cta btn btn-primary btn-sm">
          Crear Torneo
        </Link>

        <button
          className="header__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <span className={`header__hamburger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`header__hamburger-line ${menuOpen ? 'open' : ''}`} />
          <span className={`header__hamburger-line ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>
    </header>
  );
}
