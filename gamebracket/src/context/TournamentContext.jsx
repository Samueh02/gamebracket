import { createContext, useContext, useReducer, useCallback } from 'react';
import { advanceWinners } from '../utils/bracketGenerator';

const TournamentContext = createContext(null);

const initialState = {
  tournament: null,
  mode: 'edit', // 'edit' | 'view'
  isLoaded: false,
  error: null,
};

function tournamentReducer(state, action) {
  switch (action.type) {
    case 'SET_TOURNAMENT':
      return { ...state, tournament: action.payload, isLoaded: true, error: null };
    case 'SET_MODE':
      return { ...state, mode: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoaded: true };
    case 'UPDATE_MATCH': {
      const { roundIndex, matchIndex, updates } = action.payload;
      const newTournament = JSON.parse(JSON.stringify(state.tournament));
      const match = newTournament.bracket.rounds[roundIndex].matches[matchIndex];
      Object.assign(match, updates);

      if (newTournament.bracket.type === 'single_elimination') {
        newTournament.bracket = advanceWinners(newTournament.bracket);
      }

      return { ...state, tournament: newTournament };
    }
    case 'ADD_RULE': {
      const { ruleType, rule } = action.payload; // ruleType: 'punishments' | 'rewards'
      const newTournament = { ...state.tournament };
      newTournament.rules = { ...newTournament.rules };
      newTournament.rules[ruleType] = [...(newTournament.rules[ruleType] || []), rule];
      return { ...state, tournament: newTournament };
    }
    case 'REMOVE_RULE': {
      const { ruleType, ruleId } = action.payload;
      const newTournament = { ...state.tournament };
      newTournament.rules = { ...newTournament.rules };
      newTournament.rules[ruleType] = newTournament.rules[ruleType].filter(r => r.id !== ruleId);
      return { ...state, tournament: newTournament };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function TournamentProvider({ children }) {
  const [state, dispatch] = useReducer(tournamentReducer, initialState);

  const setTournament = useCallback((t) => dispatch({ type: 'SET_TOURNAMENT', payload: t }), []);
  const setMode = useCallback((m) => dispatch({ type: 'SET_MODE', payload: m }), []);
  const setError = useCallback((e) => dispatch({ type: 'SET_ERROR', payload: e }), []);
  const updateMatch = useCallback((roundIndex, matchIndex, updates) =>
    dispatch({ type: 'UPDATE_MATCH', payload: { roundIndex, matchIndex, updates } }), []);
  const addRule = useCallback((ruleType, rule) => dispatch({ type: 'ADD_RULE', payload: { ruleType, rule } }), []);
  const removeRule = useCallback((ruleType, ruleId) => dispatch({ type: 'REMOVE_RULE', payload: { ruleType, ruleId } }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);

  return (
    <TournamentContext.Provider value={{
      ...state,
      setTournament,
      setMode,
      setError,
      updateMatch,
      addRule,
      removeRule,
      reset,
    }}>
      {children}
    </TournamentContext.Provider>
  );
}

export function useTournament() {
  const context = useContext(TournamentContext);
  if (!context) throw new Error('useTournament must be used within TournamentProvider');
  return context;
}
