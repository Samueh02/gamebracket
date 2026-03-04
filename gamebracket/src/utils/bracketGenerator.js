/**
 * Bracket Generator – Genera brackets de eliminación directa
 * Trabaja con el modelo unificado de "teams" (un jugador individual = team de 1)
 */

export function generateId() {
  return Math.random().toString(36).substring(2, 10);
}

/**
 * Genera un bracket de eliminación directa
 * @param {Array} teams - Array de { id, name, players }
 * @returns {{ type: string, rounds: Array }}
 */
export function generateSingleElimination(teams) {
  const n = teams.length;
  let size = 1;
  while (size < n) size *= 2;

  const paddedTeams = [...teams];
  while (paddedTeams.length < size) {
    paddedTeams.push({ id: generateId(), name: 'BYE', players: [], isBye: true });
  }

  const seeded = seedTeams(paddedTeams);
  const rounds = [];
  const totalRounds = Math.log2(size);

  // Ronda 1
  const firstRound = [];
  for (let i = 0; i < seeded.length; i += 2) {
    const match = createMatch(seeded[i], seeded[i + 1]);
    // Auto-resolver BYEs
    if (match.team2.isBye) {
      match.winner = match.team1.id;
      match.score1 = 'W';
      match.score2 = '-';
      match.completed = true;
    } else if (match.team1.isBye) {
      match.winner = match.team2.id;
      match.score1 = '-';
      match.score2 = 'W';
      match.completed = true;
    }
    firstRound.push(match);
  }
  rounds.push({ name: 'Ronda 1', matches: firstRound });

  // Rondas siguientes vacías
  let prevMatchCount = firstRound.length;
  for (let r = 1; r < totalRounds; r++) {
    const roundMatches = [];
    for (let i = 0; i < prevMatchCount / 2; i++) {
      roundMatches.push(createMatch(null, null));
    }
    const roundName = r === totalRounds - 1 ? 'Final' :
                      r === totalRounds - 2 ? 'Semifinal' :
                      `Ronda ${r + 1}`;
    rounds.push({ name: roundName, matches: roundMatches });
    prevMatchCount = roundMatches.length;
  }

  return { type: 'single_elimination', rounds };
}

/**
 * Crea un objeto match estándar
 */
export function createMatch(team1, team2) {
  return {
    id: generateId(),
    team1: team1 || null,
    team2: team2 || null,
    score1: null,
    score2: null,
    winner: null,
    mvp: null,
    activatedRules: [],
    completed: false,
  };
}

/**
 * Seed: Empareja primero con último, etc.
 */
function seedTeams(teams) {
  const seeded = [];
  const half = teams.length / 2;
  for (let i = 0; i < half; i++) {
    seeded.push(teams[i]);
    seeded.push(teams[teams.length - 1 - i]);
  }
  return seeded;
}

/**
 * Avanza los ganadores a las siguientes rondas
 */
export function advanceWinners(bracket) {
  if (bracket.type !== 'single_elimination') return bracket;

  const rounds = bracket.rounds;
  for (let r = 0; r < rounds.length - 1; r++) {
    const currentRound = rounds[r].matches;
    const nextRound = rounds[r + 1].matches;

    for (let m = 0; m < currentRound.length; m += 2) {
      const nextMatchIndex = Math.floor(m / 2);
      const nextMatch = nextRound[nextMatchIndex];
      if (!nextMatch) continue;

      const match1 = currentRound[m];
      if (match1 && match1.winner) {
        nextMatch.team1 = match1.winner === match1.team1?.id ? match1.team1 : match1.team2;
      } else {
        nextMatch.team1 = null;
      }

      const match2 = currentRound[m + 1];
      if (match2 && match2.winner) {
        nextMatch.team2 = match2.winner === match2.team1?.id ? match2.team1 : match2.team2;
      } else {
        nextMatch.team2 = null;
      }
    }
  }

  return bracket;
}
