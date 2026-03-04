import './LandingGeneral.css';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function LandingEAFC() {
  return (
    <>
      <Helmet>
        <title>Torneos EA FC Online con Amigos – Brackets y Castigos | GameBracket</title>
        <meta name="description" content="Organiza torneos de EA FC (FIFA) online gratis con tus amigos. Brackets automáticos, castigos por goleadas y recompensas por hat-tricks. Sin registro." />
        <link rel="canonical" href="https://gamebracket.com/torneo-ea-fc" />
      </Helmet>

      <article className="landing">
        <div className="container">
          <section className="landing__hero">
            <h1 className="landing__h1">Organiza Torneos de EA FC con Castigos y Recompensas</h1>
            <p className="landing__intro">
              ¿Cansado de jugar partidas sueltas de EA FC sin que nada esté en juego? Con GameBracket puedes
              organizar torneos épicos donde el que pierde por goleada paga las pizzas y el que mete hat-trick
              elige el próximo rival. Todo automático, todo divertido.
            </p>
            <Link to="/crear" className="btn btn-primary btn-lg">⚽ Crear Torneo de EA FC</Link>
          </section>

          <div className="ad-banner">Espacio publicitario</div>

          <section className="landing__section">
            <h2>¿Por qué organizar torneos de EA FC con GameBracket?</h2>
            <p>
              EA FC (antes conocido como FIFA) es uno de los juegos más competitivos para jugar entre amigos.
              Ya sea en modo local o en línea, todos hemos tenido esas sesiones épicas de FIFA donde se juega
              "el que pierde se va" o se apuesta la siguiente ronda de cervezas. GameBracket formaliza esa diversión
              y la lleva al siguiente nivel.
            </p>
            <p>
              Con nuestra plataforma, puedes crear un torneo de eliminación directa o liga donde cada partido
              tiene consecuencias reales definidas por ti y tus amigos. No se trata solo de ganar o perder:
              se trata de las reglas locas que hacéis entre vosotros.
            </p>
            <p>
              El sistema de brackets se genera automáticamente. Solo necesitas añadir los nombres de los jugadores,
              elegir el formato y definir los castigos y recompensas. En menos de un minuto tienes tu torneo listo
              para compartir por WhatsApp.
            </p>
          </section>

          <section className="landing__section">
            <h2>Ideas de castigos y recompensas para EA FC</h2>
            <p>Aquí tienes algunas ideas populares que nuestros usuarios usan en sus torneos de EA FC:</p>
            <ul className="landing__list">
              <li>🍕 <strong>Goleada (3-0 o más):</strong> El perdedor invita a las pizzas del grupo.</li>
              <li>⚽ <strong>Hat-trick:</strong> El jugador que lo consigue elige su próximo rival.</li>
              <li>🎮 <strong>Gol de chilena/rabona:</strong> +1 punto extra en el ranking.</li>
              <li>🍽️ <strong>Último clasificado:</strong> Paga la cena de celebración.</li>
              <li>👑 <strong>Campeón del torneo:</strong> Es "El Rey" durante una semana.</li>
              <li>🔄 <strong>Derrota sin marcar gol:</strong> Debe jugar el siguiente partido con un equipo de 3 estrellas.</li>
              <li>🎵 <strong>MVP de la jornada:</strong> Elige la playlist para la siguiente sesión.</li>
              <li>😱 <strong>Autogol:</strong> -1 punto en el ranking del torneo.</li>
            </ul>
            <p>
              Por supuesto, puedes crear las reglas que quieras. El sistema es completamente flexible y permite
              cualquier tipo de castigo, recompensa o modificador de puntos que se te ocurra.
            </p>
          </section>

          <section className="landing__section">
            <h2>Cómo crear tu torneo de EA FC paso a paso</h2>
            <ol className="landing__list">
              <li><strong>Entra en GameBracket</strong> y pulsa "Crear Torneo".</li>
              <li><strong>Pon un nombre épico:</strong> "Copa del Barrio", "Torneo de los Cracks", etc.</li>
              <li><strong>Selecciona EA FC</strong> como juego del torneo.</li>
              <li><strong>Añade jugadores:</strong> Escribe los nombres de todos los participantes.</li>
              <li><strong>Elige formato:</strong> Eliminación directa para torneos rápidos, liga para sesiones largas.</li>
              <li><strong>Define los castigos:</strong> Usa nuestras sugerencias o crea los tuyos.</li>
              <li><strong>Comparte el enlace</strong> por WhatsApp y empieza a jugar.</li>
            </ol>
          </section>

          <div className="ad-banner">Espacio publicitario</div>

          <section className="landing__section landing__faq">
            <h2>Preguntas Frecuentes – Torneos EA FC</h2>
            <details className="faq-item">
              <summary>¿Funciona con EA FC 25 / EA FC 26?</summary>
              <p>Sí. GameBracket no depende de la versión del juego. Funciona con cualquier edición de EA FC (o FIFA). Tú introduces los resultados manualmente y el sistema se encarga del resto.</p>
            </details>
            <details className="faq-item">
              <summary>¿Puedo hacer un torneo presencial y online?</summary>
              <p>Por supuesto. GameBracket no requiere conexión con el juego. Funciona para torneos presenciales (todos en la misma casa) y online (cada uno en su consola). Solo necesitas introducir los resultados después de cada partido.</p>
            </details>
            <details className="faq-item">
              <summary>¿Cuántos jugadores puedo meter en un torneo de FIFA?</summary>
              <p>Desde 2 hasta 64 jugadores en eliminación directa, y hasta 32 en liga. El sistema genera automáticamente los brackets y jornadas.</p>
            </details>
            <details className="faq-item">
              <summary>¿Los castigos son obligatorios?</summary>
              <p>No. Los castigos y recompensas son totalmente opcionales. Puedes crear un torneo sin reglas especiales si lo prefieres. Pero reconozcámoslo... ¡los castigos son la mejor parte!</p>
            </details>
          </section>

          <section className="landing__cta">
            <h2>Monta tu torneo de EA FC ahora</h2>
            <p>60 segundos. Sin registro. Con castigos épicos. ¿A qué esperas?</p>
            <Link to="/crear" className="btn btn-primary btn-lg">⚽ Crear Torneo de EA FC</Link>
          </section>
        </div>
      </article>
    </>
  );
}
