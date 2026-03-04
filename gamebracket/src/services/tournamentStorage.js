/**
 * Tournament Storage – Capa de abstracción de persistencia
 * Preparada para futura migración a Firebase/Supabase
 */

const STORAGE_KEY = 'gamebracket_draft';
const LAST_TOURNAMENT_KEY = 'gamebracket_last';

const tournamentStorage = {
  /**
   * Guarda borrador en localStorage
   */
  saveDraft(tournament) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tournament));
    } catch { /* localStorage lleno o no disponible */ }
  },

  /**
   * Carga borrador desde localStorage
   */
  loadDraft() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  /**
   * Limpia borrador
   */
  clearDraft() {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* noop */ }
  },

  /**
   * Guarda el último torneo abierto (para acceso rápido)
   */
  saveLastTournament(tournament) {
    try {
      localStorage.setItem(LAST_TOURNAMENT_KEY, JSON.stringify(tournament));
    } catch { /* noop */ }
  },

  /**
   * Carga el último torneo abierto
   */
  loadLastTournament() {
    try {
      const data = localStorage.getItem(LAST_TOURNAMENT_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },
};

export default tournamentStorage;
