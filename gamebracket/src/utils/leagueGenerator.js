/**
 * League Generator – Genera torneo de liga (todos contra todos)
 * Trabaja con el modelo unificado de "teams"
 */
import { generateId, createMatch } from './bracketGenerator';

/**
 * Genera una liga todos contra todos
 * @param {Array} teams - Array de { id, name, players }
 * @returns {{ type: string, rounds: Array, allMatches: Array }}
 */
export function generateLeague(teams) {
  // Generar todos los enfrentamientos
  const allMatches = [];
  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      allMatches.push(createMatch(teams[i], teams[j]));
    }
  }

  // Organizar en jornadas usando circle method
  const jornadas = buildJornadas(teams, allMatches);

  return { type: 'league', rounds: jornadas, allMatches };
}

/**
 * Circle method para crear jornadas equilibradas
 */
function buildJornadas(teams, allMatches) {
  const jornadas = [];
  const list = [...teams];
  if (list.length % 2 !== 0) {
    list.push({ id: '__bye__', name: 'BYE', players: [], isBye: true });
  }

  const totalJornadas = list.length - 1;
  const half = list.length / 2;

  for (let r = 0; r < totalJornadas; r++) {
    const roundMatches = [];
    for (let i = 0; i < half; i++) {
      const home = list[i];
      const away = list[list.length - 1 - i];
      if (!home.isBye && !away.isBye) {
        const match = allMatches.find(m =>
          (m.team1.id === home.id && m.team2.id === away.id) ||
          (m.team1.id === away.id && m.team2.id === home.id)
        );
        if (match) roundMatches.push(match);
      }
    }
    if (roundMatches.length > 0) {
      jornadas.push({ name: `Jornada ${r + 1}`, matches: roundMatches });
    }
    // Rotar (fijando el primero)
    list.splice(1, 0, list.pop());
  }

  return jornadas;
}
