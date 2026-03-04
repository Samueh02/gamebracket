import './LandingGeneral.css';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function LandingGeneral() {
  return (
    <>
      <Helmet>
        <title>Organizador de Torneos Gaming Online Gratis | GameBracket</title>
        <meta name="description" content="Organiza torneos de videojuegos online gratis con brackets automáticos, castigos y recompensas personalizadas. EA FC, Valorant, LoL y más. Sin registro." />
        <link rel="canonical" href="https://gamebracket.com/organizador-torneos-gaming" />
      </Helmet>

      <article className="landing">
        <div className="container">
          <section className="landing__hero">
            <h1 className="landing__h1">Organizador de Torneos Gaming Online Gratis</h1>
            <p className="landing__intro">
              ¿Buscas la forma más rápida y divertida de organizar un torneo de videojuegos con tus amigos?
              GameBracket es la plataforma gratuita que te permite crear torneos personalizados con brackets automáticos,
              castigos y recompensas en menos de 60 segundos. Sin registro, sin apps, sin complicaciones.
            </p>
            <Link to="/crear" className="btn btn-primary btn-lg">⚔️ Crear Torneo Gratis</Link>
          </section>

          <div className="ad-banner">Espacio publicitario</div>

          <section className="landing__section">
            <h2>¿Qué es GameBracket?</h2>
            <p>
              GameBracket es una herramienta web diseñada para gamers que quieren organizar torneos entre amigos
              de forma rápida y sin fricción. A diferencia de otras plataformas de torneos como Challonge o Battlefy,
              GameBracket se centra en la diversión social añadiendo un sistema único de castigos y recompensas
              personalizables.
            </p>
            <p>
              Imagina esto: organizas un torneo de EA FC con tus amigos. El último clasificado paga la cena.
              Si alguien mete un hat-trick, elige el rival de la siguiente ronda. Si pierdes 3-0, invitas a las pizzas.
              Estas reglas las defines tú y tus amigos, y GameBracket se encarga de llevar el control automáticamente.
            </p>
            <p>
              Todo funciona directamente desde el navegador, sin necesidad de instalar nada ni de crear una cuenta.
              Creas tu torneo, añades jugadores, defines las reglas de castigos y recompensas, y compartes el enlace
              por WhatsApp. Así de simple. Así de rápido.
            </p>
          </section>

          <section className="landing__section">
            <h2>¿Cómo funciona el organizador de torneos?</h2>
            <p>
              El proceso es extremadamente sencillo y está diseñado para que puedas tener tu torneo funcionando
              en menos de un minuto:
            </p>
            <ol className="landing__list">
              <li><strong>Pon nombre a tu torneo:</strong> Dale un nombre épico como "Copa del Barrio" o "Torneo de los Cracks".</li>
              <li><strong>Elige el juego:</strong> Selecciona entre EA FC, Valorant, League of Legends o crea un torneo personalizado para cualquier juego.</li>
              <li><strong>Añade jugadores:</strong> Introduce los nombres de todos los participantes. Desde 2 hasta 64 jugadores.</li>
              <li><strong>Elige el formato:</strong> Eliminación directa (pierdes y te vas) o liga (todos contra todos).</li>
              <li><strong>Define castigos y recompensas:</strong> Esta es la parte divertida. Crea reglas personalizadas que se activan durante los partidos.</li>
              <li><strong>Comparte el enlace:</strong> Se genera un enlace único que puedes compartir por WhatsApp, Telegram o donde quieras.</li>
            </ol>
            <p>
              Una vez creado, introduces los resultados de cada partido directamente en el bracket. El sistema
              actualiza la clasificación automáticamente, aplica los castigos y recompensas que hayas definido,
              y muestra quién va ganando en tiempo real.
            </p>
          </section>

          <div className="ad-banner">Espacio publicitario</div>

          <section className="landing__section">
            <h2>Formatos de torneo disponibles</h2>
            <p>GameBracket soporta los formatos de torneo más populares:</p>
            <div className="landing__cards">
              <div className="card">
                <h3>🏆 Eliminación Directa</h3>
                <p>El formato clásico. Pierdes un partido y quedas eliminado. Perfecto para torneos rápidos de 4, 8, 16 o 32 jugadores. El bracket se genera automáticamente y los ganadores avanzan a la siguiente ronda hasta llegar a la gran final.</p>
              </div>
              <div className="card">
                <h3>📊 Liga (Todos contra Todos)</h3>
                <p>Todos los jugadores se enfrentan entre sí. Se acumulan puntos por victoria (3 pts), empate (1 pt) y derrota (0 pts). Ideal para torneos largos donde quieres que nadie se quede fuera tras una sola derrota.</p>
              </div>
            </div>
          </section>

          <section className="landing__section">
            <h2>El sistema de castigos y recompensas</h2>
            <p>
              Esto es lo que hace a GameBracket único. Puedes crear reglas completamente personalizadas que se
              activan manualmente cuando introduces los resultados de un partido. Algunos ejemplos:
            </p>
            <ul className="landing__list">
              <li>🍕 <strong>Castigo:</strong> "Si pierdes 3-0, invitas a las pizzas"</li>
              <li>🎵 <strong>Recompensa:</strong> "El MVP elige la música del siguiente partido"</li>
              <li>🎮 <strong>Castigo:</strong> "El último clasificado juega con sensibilidad 1"</li>
              <li>👑 <strong>Recompensa:</strong> "Si haces hat-trick, eliges rival de la siguiente ronda"</li>
              <li>🍽️ <strong>Castigo:</strong> "El último paga la cena del grupo"</li>
              <li>🏅 <strong>Puntos:</strong> "ACE en Valorant: +2 puntos extra en el ranking"</li>
            </ul>
            <p>
              Las reglas pueden ser de tres tipos: castigos (acciones que debe cumplir el jugador), recompensas
              (beneficios para el jugador) y modificadores de puntos (suman o restan puntos en el ranking).
              Tú decides qué tipo de regla usar y cuándo activarla.
            </p>
          </section>

          <section className="landing__section">
            <h2>Juegos compatibles</h2>
            <p>
              GameBracket funciona con cualquier juego, pero incluye presets especiales para los más populares:
            </p>
            <ul className="landing__list">
              <li><strong>EA FC (FIFA):</strong> Torneos de fútbol virtual con reglas especiales para hat-tricks, goleadas y más.</li>
              <li><strong>Valorant:</strong> Torneos tácticos con reglas para ACEs, muertes excesivas y clutches.</li>
              <li><strong>League of Legends:</strong> Torneos MOBA con reglas para pentakills y estadísticas.</li>
              <li><strong>Personalizado:</strong> Crea torneos de cualquier juego con tus propias reglas.</li>
            </ul>
          </section>

          <section className="landing__section landing__faq">
            <h2>Preguntas Frecuentes (FAQ)</h2>
            <details className="faq-item">
              <summary>¿Es gratis organizar un torneo?</summary>
              <p>Sí, GameBracket es 100% gratuito. No hay planes de pago ni funciones bloqueadas. Todas las funcionalidades están disponibles para todos los usuarios sin límites.</p>
            </details>
            <details className="faq-item">
              <summary>¿Necesito registrarme para usar GameBracket?</summary>
              <p>No. No necesitas crear una cuenta ni registrarte. Simplemente creas tu torneo y compartes el enlace. Todo funciona desde el navegador sin login.</p>
            </details>
            <details className="faq-item">
              <summary>¿Cómo comparto mi torneo con mis amigos?</summary>
              <p>Al crear el torneo se genera un enlace único que puedes copiar y compartir por WhatsApp, Telegram, Discord o cualquier otra plataforma. No necesitan tener cuenta para ver el torneo.</p>
            </details>
            <details className="faq-item">
              <summary>¿Cuántos jugadores puedo añadir?</summary>
              <p>Puedes añadir desde 2 hasta 64 jugadores en un torneo de eliminación directa, y hasta 32 en un torneo de liga. El sistema se adapta automáticamente al número de participantes.</p>
            </details>
            <details className="faq-item">
              <summary>¿Los castigos se aplican automáticamente?</summary>
              <p>Los castigos y recompensas se activan manualmente al introducir el resultado de cada partido. Tú marcas cuáles se activaron y el sistema se encarga del resto (actualizar ranking, aplicar puntos, etc.).</p>
            </details>
            <details className="faq-item">
              <summary>¿Funciona en móvil?</summary>
              <p>Sí. GameBracket está diseñado mobile-first. Funciona perfectamente en cualquier smartphone, tablet u ordenador. No necesitas instalar ninguna app.</p>
            </details>
          </section>

          <section className="landing__cta">
            <h2>¿Listo para organizar tu torneo?</h2>
            <p>Crea tu torneo en menos de 60 segundos y empieza la competición con tus amigos.</p>
            <Link to="/crear" className="btn btn-primary btn-lg">⚔️ Crear Torneo Ahora</Link>
          </section>
        </div>
      </article>
    </>
  );
}
