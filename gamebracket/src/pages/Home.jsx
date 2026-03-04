import './Home.css';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useRef, useState } from 'react';
import { importTournament } from '../utils/tournamentImporter';
import { parseTournament } from '../utils/tournamentParser';

export default function Home() {
  const fileInputRef = useRef(null);
  const [importError, setImportError] = useState(null);

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { tournament, error } = await importTournament(file);
    if (error) {
      setImportError(error);
      return;
    }
    // Serializar y navegar
    const { serializeTournament } = await import('../utils/tournamentSerializer');
    const { encoded } = serializeTournament(tournament);
    window.location.href = `/torneo?data=${encoded}&mode=edit`;
  };

  return (
    <>
      <Helmet>
        <title>GameBracket – Organizador de Torneos Gaming con Castigos y Recompensas</title>
        <meta name="description" content="Crea torneos de videojuegos entre amigos con castigos y recompensas personalizados. Sin registro. Comparte por enlace. 100% gratis." />
      </Helmet>

      {/* Hero */}
      <section className="hero">
        <div className="hero__bg-glow" />
        <div className="container hero__content">
          <div className="hero__badge animate-fade-in">🔥 100% Gratis · Sin Registro</div>
          <h1 className="hero__title animate-fade-in-up">
            Torneos con <span className="text-gradient">Castigos</span> y{' '}
            <span className="text-gradient">Recompensas</span>
          </h1>
          <p className="hero__subtitle animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Organiza torneos de FIFA, Valorant, LoL y más con tus amigos.
            Añade castigos y recompensas personalizadas para hacerlos épicos.
            Comparte por enlace. Sin registro. Sin drama.
          </p>
          <div className="hero__actions animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/crear" className="btn btn-primary btn-lg" id="cta-crear-torneo">
              ⚔️ Crear Torneo Gratis
            </Link>
            <button
              className="btn btn-ghost btn-lg"
              onClick={() => fileInputRef.current?.click()}
            >
              📂 Importar Torneo (.json)
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: 'none' }}
            />
          </div>
          {importError && <p className="hero__error">{importError}</p>}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section how-it-works">
        <div className="container">
          <h2 className="section__title">Cómo funciona</h2>
          <p className="section__subtitle">En menos de 60 segundos tienes tu torneo listo</p>
          <div className="steps-grid">
            {[
              { icon: '🎮', title: 'Crea tu torneo', desc: 'Pon nombre, elige juego, número de jugadores y formato.' },
              { icon: '🎯', title: 'Añade castigos', desc: 'Crea reglas locas: "El último paga la cena", "Si pierdes 3-0, invitas a pizzas".' },
              { icon: '🔗', title: 'Comparte el link', desc: 'Genera un enlace único y compártelo por WhatsApp con tu grupo.' },
              { icon: '🏆', title: '¡A jugar!', desc: 'Introduce resultados, activa castigos y mira quién es el rey.' },
            ].map((step, i) => (
              <div key={i} className="step-card animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="step-card__icon">{step.icon}</div>
                <div className="step-card__number">{i + 1}</div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ejemplos de Castigos */}
      <section className="section castigos-showcase">
        <div className="container">
          <h2 className="section__title">Ejemplos de Castigos y Recompensas</h2>
          <p className="section__subtitle">Todo personalizable. Tú pones las reglas.</p>
          <div className="castigos-grid">
            {[
              { type: 'castigo', icon: '🍕', text: 'Si pierdes 3-0, invitas a las pizzas', game: 'EA FC' },
              { type: 'recompensa', icon: '🎵', text: 'El MVP elige la música del siguiente partido', game: 'Todos' },
              { type: 'castigo', icon: '🎮', text: 'El último clasificado juega con sensibilidad 1', game: 'Valorant' },
              { type: 'recompensa', icon: '👑', text: 'Si haces hat-trick, eliges rival siguiente ronda', game: 'EA FC' },
              { type: 'castigo', icon: '🍽️', text: 'El último paga la cena del grupo', game: 'Todos' },
              { type: 'recompensa', icon: '🏅', text: 'El campeón es leyenda por una semana', game: 'Todos' },
            ].map((item, i) => (
              <div key={i} className={`castigo-card castigo-card--${item.type}`}>
                <div className="castigo-card__header">
                  <span className="castigo-card__icon">{item.icon}</span>
                  <span className={`badge badge-${item.type}`}>{item.type}</span>
                </div>
                <p className="castigo-card__text">{item.text}</p>
                <span className="castigo-card__game">{item.game}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Juegos soportados */}
      <section className="section games-section">
        <div className="container">
          <h2 className="section__title">Juegos Soportados</h2>
          <div className="games-grid">
            {[
              { name: 'EA FC', icon: '⚽', color: 'var(--game-eafc)', link: '/torneo-ea-fc' },
              { name: 'Valorant', icon: '🔫', color: 'var(--game-valorant)', link: '/torneo-valorant' },
              { name: 'League of Legends', icon: '🧙', color: 'var(--game-lol)', link: '/crear' },
              { name: 'Personalizado', icon: '🎲', color: 'var(--game-custom)', link: '/crear' },
            ].map((game, i) => (
              <Link key={i} to={game.link} className="game-card" style={{ '--game-color': game.color }}>
                <span className="game-card__icon">{game.icon}</span>
                <span className="game-card__name">{game.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section cta-section">
        <div className="container cta-section__inner">
          <h2 className="cta-section__title">¿Listo para el <span className="text-gradient">caos competitivo</span>?</h2>
          <p className="cta-section__text">Crea tu torneo en menos de un minuto y empieza la guerra con tus amigos.</p>
          <Link to="/crear" className="btn btn-primary btn-lg">
            ⚔️ Crear mi Torneo
          </Link>
        </div>
      </section>

      {/* Ad Banner (placeholder) */}
      <div className="ad-banner">Espacio publicitario</div>
    </>
  );
}
