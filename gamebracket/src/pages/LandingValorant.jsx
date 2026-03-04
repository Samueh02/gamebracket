import './LandingGeneral.css';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function LandingValorant() {
  return (
    <>
      <Helmet>
        <title>Torneos Valorant con Amigos – Brackets y Castigos | GameBracket</title>
        <meta name="description" content="Organiza torneos de Valorant online gratis con brackets automáticos. Castigos por morir demasiado y recompensas por ACEs. Sin registro. Comparte por enlace." />
        <link rel="canonical" href="https://gamebracket.com/torneo-valorant" />
      </Helmet>

      <article className="landing">
        <div className="container">
          <section className="landing__hero">
            <h1 className="landing__h1">Organiza Torneos de Valorant con Castigos Épicos</h1>
            <p className="landing__intro">
              Lleva tus partidas de Valorant al siguiente nivel con torneos organizados. Brackets automáticos,
              castigos por morir demasiado y recompensas por clutches legendarios. Todo gratis, sin registro
              y compartible por enlace.
            </p>
            <Link to="/crear" className="btn btn-primary btn-lg">🔫 Crear Torneo de Valorant</Link>
          </section>

          <div className="ad-banner">Espacio publicitario</div>

          <section className="landing__section">
            <h2>Torneos de Valorant entre amigos: hazlos épicos</h2>
            <p>
              Valorant es el shooter táctico más competitivo del momento. Millones de jugadores se enfrentan
              diariamente en ranked, pero ¿qué pasa cuando quieres organizar algo especial con tu grupo de amigos?
              Las partidas personalizadas están bien, pero sin un formato de torneo organizado, todo se queda en
              "a ver quién gana más".
            </p>
            <p>
              GameBracket cambia eso. Con nuestra plataforma puedes crear un torneo estructurado en eliminación
              directa o liga donde cada partida tiene consecuencias. ¿Tu amigo muere más de 20 veces? Castigo.
              ¿Alguien hace un ACE? Recompensa. ¿El último clasificado? Juega la siguiente partida con sensibilidad 1.
            </p>
            <p>
              Todo se gestiona desde el navegador, sin instalar nada. Creas el torneo, compartes el enlace por
              Discord y a jugar. Cada equipo o jugador introduce sus resultados y el bracket se actualiza en
              tiempo real. El sistema de castigos y recompensas convierte partidas normales en momentos legendarios.
            </p>
          </section>

          <section className="landing__section">
            <h2>Ideas de castigos y recompensas para Valorant</h2>
            <ul className="landing__list">
              <li>💀 <strong>Más de 20 muertes:</strong> Juegas la siguiente partida con sensibilidad 1.</li>
              <li>🎯 <strong>ACE (5 kills en una ronda):</strong> +2 puntos extra en el ranking.</li>
              <li>🗺️ <strong>MVP del partido:</strong> Elige el mapa de la siguiente partida.</li>
              <li>🔫 <strong>Clutch 1v3 o superior:</strong> El equipo rival lleva Sheriff la siguiente ronda.</li>
              <li>🧹 <strong>Barrida (13-0):</strong> El equipo perdedor cambia todos de agente.</li>
              <li>🎵 <strong>Mejor KD del torneo:</strong> Elige la playlist del Discord durante la semana.</li>
              <li>😱 <strong>Peor KD del torneo:</strong> Tiene que ser IGL la siguiente partida.</li>
              <li>🏆 <strong>Campeón:</strong> Elige el skin que todos tienen que usar el siguiente mes.</li>
            </ul>
            <p>
              Estas son solo sugerencias. El sistema te permite crear cualquier regla que se te ocurra.
              La clave está en que tú y tus amigos decidís qué hace cada situación del juego más divertida.
            </p>
          </section>

          <section className="landing__section">
            <h2>Formatos ideales para torneos de Valorant</h2>
            <div className="landing__cards">
              <div className="card">
                <h3>🏆 1v1 Eliminación Directa</h3>
                <p>Perfecto para torneos rápidos entre amigos. Duelos directos donde el perdedor queda eliminado. Ideal para 4-8 jugadores.</p>
              </div>
              <div className="card">
                <h3>📊 Liga por Equipos</h3>
                <p>Divide a tus amigos en equipos y organiza una liga donde todos juegan contra todos. El mejor equipo se lleva la gloria y el peor, los castigos.</p>
              </div>
            </div>
          </section>

          <div className="ad-banner">Espacio publicitario</div>

          <section className="landing__section landing__faq">
            <h2>Preguntas Frecuentes – Torneos Valorant</h2>
            <details className="faq-item">
              <summary>¿Puedo organizar torneos por equipos?</summary>
              <p>Sí. Simplemente añade los nombres de los equipos en lugar de jugadores individuales. El sistema trata cada entrada como un participante, así que funciona perfectamente para equipos de 2, 3 o 5 jugadores.</p>
            </details>
            <details className="faq-item">
              <summary>¿Se conecta automáticamente con Valorant?</summary>
              <p>No. GameBracket es independiente del juego. Tú introduces los resultados manualmente después de cada partida. Esto lo hace compatible con cualquier versión del juego y cualquier modo.</p>
            </details>
            <details className="faq-item">
              <summary>¿Puedo hacer torneos de custom games?</summary>
              <p>¡Por supuesto! GameBracket es perfecto para organizar partidas personalizadas de Valorant. Creas el bracket, decides los enfrentamientos y vas introduciendo resultados a medida que jugáis.</p>
            </details>
            <details className="faq-item">
              <summary>¿Cómo funciona el ranking en un torneo de Valorant?</summary>
              <p>En liga: 3 puntos por victoria, 0 por derrota. En eliminación: avanzas o te vas. Además, los modificadores de puntos de los castigos y recompensas se suman al ranking final.</p>
            </details>
          </section>

          <section className="landing__cta">
            <h2>¿Listo para el torneo más épico de Valorant?</h2>
            <p>Crea tu torneo, define los castigos y comparte el enlace con tu squad.</p>
            <Link to="/crear" className="btn btn-primary btn-lg">🔫 Crear Torneo de Valorant</Link>
          </section>
        </div>
      </article>
    </>
  );
}
