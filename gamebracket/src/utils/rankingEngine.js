/**
 * Ranking Engine – Calcula el ranking basado en el modelo de teams
 */

/**
 * Calcula ranking para eliminación directa
 */
export function calculateEliminationRanking(bracket, rules) {
  const stats = {};

  for (const round of bracket.rounds) {
    for (const match of round.matches) {
      if (!match.completed) continue;
      if (match.team1?.isBye || match.team2?.isBye) continue;

      const t1Id = match.team1?.id;
      const t2Id = match.team2?.id;

      if (t1Id) {
        if (!stats[t1Id]) stats[t1Id] = createStats(match.team1);
        if (match.winner === t1Id) { stats[t1Id].wins++; stats[t1Id].points += 3; }
        else { stats[t1Id].losses++; }
        if (match.mvp === t1Id) stats[t1Id].mvps++;
      }

      if (t2Id) {
        if (!stats[t2Id]) stats[t2Id] = createStats(match.team2);
        if (match.winner === t2Id) { stats[t2Id].wins++; stats[t2Id].points += 3; }
        else { stats[t2Id].losses++; }
        if (match.mvp === t2Id) stats[t2Id].mvps++;
      }

      applyRulePoints(match, stats, rules);
    }
  }

  return Object.values(stats).sort((a, b) => b.points - a.points || b.wins - a.wins);
}

/**
 * Calcula ranking para liga
 */
export function calculateLeagueRanking(bracket, rules) {
  const stats = {};
  const allMatches = bracket.allMatches || bracket.rounds.flatMap(r => r.matches);

  for (const match of allMatches) {
    if (!match.completed) continue;

    const t1Id = match.team1?.id;
    const t2Id = match.team2?.id;

    if (t1Id && !match.team1.isBye) {
      if (!stats[t1Id]) stats[t1Id] = createStats(match.team1);
      const s1 = parseInt(match.score1) || 0;
      const s2 = parseInt(match.score2) || 0;
      stats[t1Id].goalsFor += s1;
      stats[t1Id].goalsAgainst += s2;

      if (match.winner === t1Id) { stats[t1Id].wins++; stats[t1Id].points += 3; }
      else if (!match.winner && match.completed) { stats[t1Id].draws++; stats[t1Id].points += 1; }
      else { stats[t1Id].losses++; }
      if (match.mvp === t1Id) stats[t1Id].mvps++;
    }

    if (t2Id && !match.team2.isBye) {
      if (!stats[t2Id]) stats[t2Id] = createStats(match.team2);
      const s1 = parseInt(match.score1) || 0;
      const s2 = parseInt(match.score2) || 0;
      stats[t2Id].goalsFor += s2;
      stats[t2Id].goalsAgainst += s1;

      if (match.winner === t2Id) { stats[t2Id].wins++; stats[t2Id].points += 3; }
      else if (!match.winner && match.completed) { stats[t2Id].draws++; stats[t2Id].points += 1; }
      else { stats[t2Id].losses++; }
      if (match.mvp === t2Id) stats[t2Id].mvps++;
    }

    applyRulePoints(match, stats, rules);
  }

  return Object.values(stats).sort((a, b) =>
    b.points - a.points ||
    (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst) ||
    b.goalsFor - a.goalsFor
  );
}

function createStats(team) {
  return {
    id: team.id,
    name: team.name,
    wins: 0,
    draws: 0,
    losses: 0,
    points: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    mvps: 0,
    rulesApplied: [],
  };
}

/**
 * Aplica puntos de reglas activadas
 */
function applyRulePoints(match, stats, rules) {
  if (!match.activatedRules || !rules) return;

  const allRules = [...(rules.punishments || []), ...(rules.rewards || [])];

  for (const activated of match.activatedRules) {
    const rule = allRules.find(r => r.id === activated.ruleId);
    if (!rule || !rule.points) continue;

    const targetId = activated.targetTeamId;
    if (targetId && stats[targetId]) {
      stats[targetId].points += rule.points;
      stats[targetId].rulesApplied.push({
        ruleName: rule.description,
        points: rule.points,
        matchId: match.id,
      });
    }
  }
}
