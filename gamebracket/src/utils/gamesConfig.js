/**
 * Games Configuration – Configuración de juegos soportados
 * Sistema universal: cualquier juego funciona, estos son presets populares.
 */

export const GAMES_CONFIG = {
  'EA FC': { icon: '⚽', color: '#1db954', defaultTeamSize: 1 },
  'Valorant': { icon: '🔫', color: '#ff4655', defaultTeamSize: 5 },
  'League of Legends': { icon: '🧙', color: '#c89b3c', defaultTeamSize: 5 },
  'Call of Duty': { icon: '🎯', color: '#4caf50', defaultTeamSize: 4 },
  'Fortnite': { icon: '🏗️', color: '#9c27b0', defaultTeamSize: 1 },
  'Rocket League': { icon: '🚗', color: '#1565c0', defaultTeamSize: 3 },
};

export const CUSTOM_GAME_KEY = '__custom__';

/**
 * Obtiene la config de un juego. Si no existe, devuelve defaults.
 */
export function getGameConfig(gameName) {
  if (GAMES_CONFIG[gameName]) return { name: gameName, ...GAMES_CONFIG[gameName] };
  return { name: gameName, icon: '🎮', color: '#6c5ce7', defaultTeamSize: 1 };
}

/**
 * Lista todos los juegos disponibles + opción personalizada
 */
export function getGamesList() {
  const games = Object.entries(GAMES_CONFIG).map(([name, config]) => ({
    id: name,
    name,
    ...config,
  }));
  games.push({ id: CUSTOM_GAME_KEY, name: 'Otro juego...', icon: '🎲', color: '#6c5ce7', defaultTeamSize: 1 });
  return games;
}

/**
 * Presets de castigos y recompensas por juego
 */
export const RULES_PRESETS = {
  'EA FC': {
    punishments: [
      { description: 'Si pierdes 3-0, invitas a las pizzas' },
      { description: 'Último clasificado paga la cena del grupo' },
      { description: 'Si metes autogol, -1 punto', points: -1 },
    ],
    rewards: [
      { description: 'Hat-trick: elige el rival de la siguiente ronda' },
      { description: 'Gol de chilena: +1 punto extra', points: 1 },
      { description: 'Campeón: es "El Rey" durante una semana' },
    ],
  },
  'Valorant': {
    punishments: [
      { description: 'Más de 20 muertes: juegas con sensibilidad 1' },
      { description: 'Peor KD del torneo: eres IGL la próxima vez' },
      { description: 'Barrida (13-0): cambias de agente' },
    ],
    rewards: [
      { description: 'ACE: +2 puntos extra', points: 2 },
      { description: 'MVP del partido: elige el mapa siguiente' },
      { description: 'Clutch 1v3+: +1 punto extra', points: 1 },
    ],
  },
  'League of Legends': {
    punishments: [
      { description: 'Más muertes que asesinatos: castigo del grupo' },
      { description: 'Último clasificado: juega solo support una semana' },
    ],
    rewards: [
      { description: 'Pentakill: +3 puntos extra', points: 3 },
      { description: 'MVP: elige bans del rival siguiente' },
    ],
  },
};
