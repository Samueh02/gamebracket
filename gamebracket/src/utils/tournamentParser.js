/**
 * Tournament Parser – Decodifica y valida los datos del torneo desde la URL
 */
import LZString from 'lz-string';

export const CURRENT_VERSION = 1;
const MAX_VERSION = 1;

/**
 * Parsea un torneo desde un string comprimido
 * @param {string} encoded - String codificado con lz-string
 * @returns {{ tournament: object|null, error: string|null }}
 */
export function parseTournament(encoded) {
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return { tournament: null, error: 'No se pudo descomprimir el enlace. Puede estar corrupto.' };

    const data = JSON.parse(json);
    const validation = validateTournament(data);
    if (validation) return { tournament: null, error: validation };

    return { tournament: data, error: null };
  } catch (e) {
    console.error('Parse error:', e);
    return { tournament: null, error: 'El enlace del torneo es inválido o está dañado.' };
  }
}

/**
 * Valida la estructura del torneo
 */
function validateTournament(data) {
  if (!data || typeof data !== 'object') return 'Datos del torneo inválidos.';
  if (typeof data.version !== 'number' || data.version > MAX_VERSION) return 'Versión del torneo no soportada. Actualiza GameBracket.';
  if (!data.name || typeof data.name !== 'string') return 'El torneo no tiene nombre.';
  if (!data.game || typeof data.game !== 'string') return 'El torneo no tiene juego.';
  if (!data.format || !['single_elimination', 'league'].includes(data.format)) return 'Formato de torneo no reconocido.';
  if (!data.teams || !Array.isArray(data.teams) || data.teams.length < 2) return 'El torneo necesita al menos 2 participantes.';
  if (!data.bracket || !data.bracket.rounds) return 'El bracket del torneo es inválido.';

  // Validate rules structure
  if (data.rules) {
    if (typeof data.rules !== 'object') return 'Las reglas del torneo son inválidas.';
    // Accept both old format (array) and new format (object with punishments/rewards)
    if (Array.isArray(data.rules)) {
      // Migrate old format
      data.rules = { punishments: data.rules, rewards: [] };
    }
  } else {
    data.rules = { punishments: [], rewards: [] };
  }

  // Sanitize strings against XSS
  sanitizeStrings(data);

  return null; // valid
}

/**
 * Sanitiza strings para prevenir XSS
 */
function sanitizeStrings(obj) {
  if (typeof obj === 'string') return obj.replace(/[<>&"'`]/g, '');
  if (Array.isArray(obj)) obj.forEach(sanitizeStrings);
  else if (typeof obj === 'object' && obj !== null) {
    for (const key of Object.keys(obj)) {
      if (typeof obj[key] === 'string') {
        obj[key] = obj[key].replace(/[<>&"'`]/g, '');
      } else {
        sanitizeStrings(obj[key]);
      }
    }
  }
}
