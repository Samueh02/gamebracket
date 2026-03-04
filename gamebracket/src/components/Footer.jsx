import './Footer.css';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <span className="footer__logo">⚔️ Game<span className="text-gradient">Bracket</span></span>
          <p className="footer__tagline">Torneos con castigos y recompensas entre amigos.</p>
        </div>
        <div className="footer__links">
          <Link to="/organizador-torneos-gaming">Organizador de Torneos</Link>
          <Link to="/torneo-ea-fc">Torneos EA FC</Link>
          <Link to="/torneo-valorant">Torneos Valorant</Link>
        </div>
        <div className="footer__copy">
          <p>© {new Date().getFullYear()} GameBracket. Hecho con 🎮 para gamers.</p>
        </div>
      </div>
    </footer>
  );
}
