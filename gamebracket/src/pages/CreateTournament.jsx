import './CreateTournament.css';
import { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { generateId, generateSingleElimination } from '../utils/bracketGenerator';
import { generateLeague } from '../utils/leagueGenerator';
import { serializeTournament } from '../utils/tournamentSerializer';
import { exportTournament } from '../utils/tournamentExporter';
import { CURRENT_VERSION } from '../utils/tournamentParser';
import { getGamesList, getGameConfig, CUSTOM_GAME_KEY, RULES_PRESETS } from '../utils/gamesConfig';
import tournamentStorage from '../services/tournamentStorage';

const GAMES = getGamesList();

const FORMATS = [
  { id: 'single_elimination', name: 'Eliminación Directa', icon: '🏆', desc: 'Pierdes y te vas. El clásico.' },
  { id: 'league', name: 'Liga (Todos vs Todos)', icon: '📊', desc: 'Todos juegan contra todos. El que más puntos gana.' },
];

export default function CreateTournament() {
  // Wizard steps: 1=Tipo, 2=Info, 3=Formato, 4=Equipos/Jugadores, 5=Castigos, 6=Listo
  const [step, setStep] = useState(1);

  // Step 1: Tipo de torneo
  const [tournamentType, setTournamentType] = useState(''); // 'individual' | 'teams'

  // Step 2: Info
  const [name, setName] = useState('');
  const [game, setGame] = useState('');
  const [customGame, setCustomGame] = useState('');
  const [teamSize, setTeamSize] = useState(1);

  // Step 3: Formato
  const [format, setFormat] = useState('');

  // Step 4: Teams/Players
  const [teamEntries, setTeamEntries] = useState([
    { name: '', players: [''] },
    { name: '', players: [''] },
  ]);

  // Step 5: Rules
  const [punishments, setPunishments] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [newRule, setNewRule] = useState({ description: '', type: 'punishment', points: 0 });

  // Step 6: Share result
  const [shareResult, setShareResult] = useState(null);
  const [showToast, setShowToast] = useState(false);

  // Resolved game name
  const resolvedGameName = game === CUSTOM_GAME_KEY ? customGame : game;
  const gameConfig = resolvedGameName ? getGameConfig(resolvedGameName) : null;

  // When game changes, set default teamSize
  const handleGameSelect = (gameId) => {
    setGame(gameId);
    if (gameId !== CUSTOM_GAME_KEY) {
      const config = getGameConfig(gameId);
      setTeamSize(tournamentType === 'individual' ? 1 : config.defaultTeamSize);
    } else {
      setTeamSize(tournamentType === 'individual' ? 1 : 1);
    }
  };

  // When tournament type changes
  const handleTypeSelect = (type) => {
    setTournamentType(type);
    if (type === 'individual') {
      setTeamSize(1);
      setTeamEntries([{ name: '', players: [''] }, { name: '', players: [''] }]);
    } else {
      const defaultSize = game && game !== CUSTOM_GAME_KEY ?
        getGameConfig(game).defaultTeamSize : 2;
      setTeamSize(defaultSize);
      setTeamEntries([
        { name: '', players: Array(defaultSize).fill('') },
        { name: '', players: Array(defaultSize).fill('') },
      ]);
    }
  };

  // Team/Player management
  const addTeamEntry = () => {
    const newEntry = tournamentType === 'individual'
      ? { name: '', players: [''] }
      : { name: '', players: Array(teamSize).fill('') };
    setTeamEntries(prev => [...prev, newEntry]);
  };

  const removeTeamEntry = (i) => setTeamEntries(prev => prev.filter((_, idx) => idx !== i));

  const updateTeamName = (i, val) => {
    setTeamEntries(prev => {
      const c = [...prev];
      c[i] = { ...c[i], name: val };
      return c;
    });
  };

  const updatePlayerName = (teamIdx, playerIdx, val) => {
    setTeamEntries(prev => {
      const c = [...prev];
      const players = [...c[teamIdx].players];
      players[playerIdx] = val;
      c[teamIdx] = { ...c[teamIdx], players };
      return c;
    });
  };

  // Rules management
  const addRule = () => {
    if (!newRule.description.trim()) return;
    const rule = { ...newRule, id: generateId(), points: newRule.type === 'points' ? (parseInt(newRule.points) || 0) : 0 };
    if (newRule.type === 'punishment' || newRule.type === 'points') {
      setPunishments(r => [...r, { ...rule, type: newRule.type === 'points' ? 'points' : 'punishment' }]);
    } else {
      setRewards(r => [...r, rule]);
    }
    setNewRule({ description: '', type: 'punishment', points: 0 });
  };

  const removeRule = (id, list) => {
    if (list === 'punishments') setPunishments(r => r.filter(x => x.id !== id));
    else setRewards(r => r.filter(x => x.id !== id));
  };

  const loadPresets = () => {
    const presets = RULES_PRESETS[resolvedGameName];
    if (!presets) return;
    const newP = (presets.punishments || []).map(r => ({ ...r, id: generateId(), type: 'punishment' }));
    const newR = (presets.rewards || []).map(r => ({ ...r, id: generateId(), type: 'reward' }));
    setPunishments(prev => [...prev, ...newP]);
    setRewards(prev => [...prev, ...newR]);
  };

  // Validation
  const canProceedStep1 = !!tournamentType;
  const canProceedStep2 = name.trim() && (game === CUSTOM_GAME_KEY ? customGame.trim() : !!game);
  const canProceedStep3 = !!format;

  const validTeams = teamEntries.filter(t => {
    if (tournamentType === 'individual') {
      return t.players[0]?.trim();
    }
    return t.name.trim() && t.players.some(p => p.trim());
  });
  const canProceedStep4 = validTeams.length >= 2;

  // Create tournament
  const handleCreate = useCallback(() => {
    const teams = validTeams.map(entry => {
      if (tournamentType === 'individual') {
        const playerName = entry.players[0].trim();
        return { id: generateId(), name: playerName, players: [playerName] };
      }
      return {
        id: generateId(),
        name: entry.name.trim(),
        players: entry.players.filter(p => p.trim()),
      };
    });

    const bracket = format === 'single_elimination'
      ? generateSingleElimination(teams)
      : generateLeague(teams);

    const tournament = {
      version: CURRENT_VERSION,
      name: name.trim(),
      game: resolvedGameName,
      format,
      teamSize: tournamentType === 'individual' ? 1 : teamSize,
      teams,
      bracket,
      rules: { punishments, rewards },
      createdAt: Date.now(),
    };

    tournamentStorage.saveDraft(tournament);
    tournamentStorage.saveLastTournament(tournament);

    const { encoded, isOverLimit } = serializeTournament(tournament);

    if (isOverLimit) {
      setShareResult({ isOverLimit: true, tournament });
    } else {
      const url = `${window.location.origin}/torneo?data=${encoded}&mode=edit`;
      setShareResult({ isOverLimit: false, url, tournament });
    }

    setStep(6);
  }, [name, resolvedGameName, format, tournamentType, teamSize, validTeams, punishments, rewards]);

  const copyLink = async () => {
    if (shareResult?.url) {
      await navigator.clipboard.writeText(shareResult.url);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    }
  };

  const shareLink = async () => {
    if (navigator.share && shareResult?.url) {
      try {
        await navigator.share({
          title: `🏆 Torneo: ${name}`,
          text: `¡Únete a mi torneo "${name}" en GameBracket!`,
          url: shareResult.url,
        });
      } catch { /* cancelled */ }
    }
  };

  const handleDownload = () => {
    if (shareResult?.tournament) exportTournament(shareResult.tournament);
  };

  const goToTournament = () => {
    if (shareResult?.url) window.location.href = shareResult.url;
  };

  const totalSteps = 6;

  return (
    <>
      <Helmet>
        <title>Crear Torneo – GameBracket</title>
        <meta name="description" content="Crea tu torneo gaming con castigos y recompensas personalizadas en menos de 60 segundos." />
      </Helmet>

      <div className="create-page">
        <div className="container">
          {/* Progress Bar */}
          <div className="progress-bar">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map(s => (
              <div key={s} className={`progress-bar__step ${step >= s ? 'active' : ''} ${step === s ? 'current' : ''}`}>
                <div className="progress-bar__dot">{step > s ? '✓' : s}</div>
                <span className="progress-bar__label">
                  {s === 1 ? 'Tipo' : s === 2 ? 'Info' : s === 3 ? 'Formato' : s === 4 ? (tournamentType === 'individual' ? 'Jugadores' : 'Equipos') : s === 5 ? 'Castigos' : 'Listo'}
                </span>
              </div>
            ))}
          </div>

          {/* Step 1: Tipo de torneo */}
          {step === 1 && (
            <div className="create-step animate-fade-in-up">
              <h1 className="create-step__title">⚔️ Tipo de Torneo</h1>
              <p className="create-step__subtitle">¿Jugáis como individuales o por equipos?</p>

              <div className="format-selector">
                <button
                  className={`format-card ${tournamentType === 'individual' ? 'selected' : ''}`}
                  onClick={() => handleTypeSelect('individual')}
                  type="button"
                >
                  <span className="format-card__icon">👤</span>
                  <div>
                    <span className="format-card__name">Individual</span>
                    <span className="format-card__desc">Cada jugador compite solo. 1v1.</span>
                  </div>
                </button>
                <button
                  className={`format-card ${tournamentType === 'teams' ? 'selected' : ''}`}
                  onClick={() => handleTypeSelect('teams')}
                  type="button"
                >
                  <span className="format-card__icon">👥</span>
                  <div>
                    <span className="format-card__name">Por Equipos</span>
                    <span className="format-card__desc">Equipos de 2, 3, 5... lo que quieras.</span>
                  </div>
                </button>
              </div>

              <button
                className="btn btn-primary btn-lg create-step__next"
                disabled={!canProceedStep1}
                onClick={() => setStep(2)}
              >
                Siguiente →
              </button>
            </div>
          )}

          {/* Step 2: Info */}
          {step === 2 && (
            <div className="create-step animate-fade-in-up">
              <h2 className="create-step__title">🎮 Info del Torneo</h2>
              <p className="create-step__subtitle">Dale un nombre épico y elige el juego</p>

              <div className="form-group">
                <label className="form-label">Nombre del Torneo</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Ej: Copa del Barrio, Torneo de los Cracks..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                  id="tournament-name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Juego</label>
                <div className="game-selector">
                  {GAMES.map(g => (
                    <button
                      key={g.id}
                      className={`game-selector__btn ${game === g.id ? 'selected' : ''}`}
                      style={{ '--sel-color': g.color }}
                      onClick={() => handleGameSelect(g.id)}
                      type="button"
                    >
                      <span className="game-selector__icon">{g.icon}</span>
                      <span>{g.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {game === CUSTOM_GAME_KEY && (
                <div className="form-group animate-fade-in">
                  <label className="form-label">Nombre del juego</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="Ej: Mario Kart, Tekken, Smash Bros..."
                    value={customGame}
                    onChange={(e) => setCustomGame(e.target.value)}
                    maxLength={40}
                  />
                </div>
              )}

              {tournamentType === 'teams' && (
                <div className="form-group animate-fade-in">
                  <label className="form-label">Jugadores por equipo</label>
                  <input
                    className="form-input"
                    type="number"
                    min="2"
                    max="10"
                    value={teamSize}
                    onChange={(e) => {
                      const val = Math.max(2, Math.min(10, parseInt(e.target.value) || 2));
                      setTeamSize(val);
                      // Ajustar entries
                      setTeamEntries(prev => prev.map(entry => ({
                        ...entry,
                        players: Array(val).fill('').map((_, i) => entry.players[i] || ''),
                      })));
                    }}
                  />
                </div>
              )}

              <div className="create-step__actions">
                <button className="btn btn-ghost" onClick={() => setStep(1)}>← Atrás</button>
                <button className="btn btn-primary btn-lg" disabled={!canProceedStep2} onClick={() => setStep(3)}>
                  Siguiente →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Formato */}
          {step === 3 && (
            <div className="create-step animate-fade-in-up">
              <h2 className="create-step__title">🏆 Formato del Torneo</h2>
              <p className="create-step__subtitle">¿Cómo quieres que se juegue?</p>

              <div className="format-selector">
                {FORMATS.map(f => (
                  <button
                    key={f.id}
                    className={`format-card ${format === f.id ? 'selected' : ''}`}
                    onClick={() => setFormat(f.id)}
                    type="button"
                  >
                    <span className="format-card__icon">{f.icon}</span>
                    <div>
                      <span className="format-card__name">{f.name}</span>
                      <span className="format-card__desc">{f.desc}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="create-step__actions">
                <button className="btn btn-ghost" onClick={() => setStep(2)}>← Atrás</button>
                <button className="btn btn-primary btn-lg" disabled={!canProceedStep3} onClick={() => setStep(4)}>
                  Siguiente →
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Teams/Players */}
          {step === 4 && (
            <div className="create-step animate-fade-in-up">
              <h2 className="create-step__title">
                {tournamentType === 'individual' ? '👤 Jugadores' : '👥 Equipos'}
              </h2>
              <p className="create-step__subtitle">
                {tournamentType === 'individual'
                  ? 'Añade los nombres de los participantes'
                  : `Crea los equipos (${teamSize} jugadores por equipo)`
                }
              </p>

              <div className="players-list">
                {teamEntries.map((entry, ti) => (
                  <div key={ti} className={`team-entry ${tournamentType === 'teams' ? 'team-entry--team' : ''}`}>
                    {tournamentType === 'teams' && (
                      <div className="team-entry__header">
                        <span className="team-entry__number">Equipo {ti + 1}</span>
                        <input
                          className="form-input team-entry__name-input"
                          type="text"
                          placeholder={`Nombre del equipo ${ti + 1}`}
                          value={entry.name}
                          onChange={(e) => updateTeamName(ti, e.target.value)}
                          maxLength={30}
                        />
                        {teamEntries.length > 2 && (
                          <button className="btn btn-icon btn-danger" onClick={() => removeTeamEntry(ti)} title="Eliminar">✕</button>
                        )}
                      </div>
                    )}
                    <div className="team-entry__players">
                      {entry.players.map((p, pi) => (
                        <div key={pi} className="player-input-row">
                          <span className="player-input-row__number">
                            {tournamentType === 'individual' ? ti + 1 : `J${pi + 1}`}
                          </span>
                          <input
                            className="form-input"
                            type="text"
                            placeholder={tournamentType === 'individual' ? `Jugador ${ti + 1}` : `Jugador ${pi + 1}`}
                            value={p}
                            onChange={(e) => updatePlayerName(ti, pi, e.target.value)}
                            maxLength={30}
                          />
                          {tournamentType === 'individual' && teamEntries.length > 2 && (
                            <button className="btn btn-icon btn-danger" onClick={() => removeTeamEntry(ti)} title="Eliminar">✕</button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button className="btn btn-ghost add-player-btn" onClick={addTeamEntry}>
                + Añadir {tournamentType === 'individual' ? 'Jugador' : 'Equipo'}
              </button>

              <div className="create-step__actions">
                <button className="btn btn-ghost" onClick={() => setStep(3)}>← Atrás</button>
                <button className="btn btn-primary btn-lg" disabled={!canProceedStep4} onClick={() => setStep(5)}>
                  Siguiente →
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Castigos y Recompensas */}
          {step === 5 && (
            <div className="create-step animate-fade-in-up">
              <h2 className="create-step__title">🎯 Castigos y Recompensas</h2>
              <p className="create-step__subtitle">
                Define las reglas que harán tu torneo épico. <em>Totalmente opcional.</em>
              </p>

              {resolvedGameName && RULES_PRESETS[resolvedGameName] && (
                <button className="btn btn-secondary preset-btn" onClick={loadPresets}>
                  ✨ Cargar sugerencias para {resolvedGameName}
                </button>
              )}

              {/* Punishments */}
              {punishments.length > 0 && (
                <div className="rules-section">
                  <h3 className="rules-section__title">🔴 Castigos</h3>
                  <div className="rules-list">
                    {punishments.map(rule => (
                      <div key={rule.id} className="rule-item">
                        <div className="rule-item__info">
                          <span className="badge badge-castigo">{rule.points ? 'puntos' : 'castigo'}</span>
                          <span className="rule-item__desc">{rule.description}</span>
                          {rule.points !== 0 && rule.points !== undefined && (
                            <span className="rule-item__points">{rule.points > 0 ? `+${rule.points}` : rule.points} pts</span>
                          )}
                        </div>
                        <button className="btn btn-icon btn-ghost" onClick={() => removeRule(rule.id, 'punishments')}>✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Rewards */}
              {rewards.length > 0 && (
                <div className="rules-section">
                  <h3 className="rules-section__title">🟢 Recompensas</h3>
                  <div className="rules-list">
                    {rewards.map(rule => (
                      <div key={rule.id} className="rule-item">
                        <div className="rule-item__info">
                          <span className="badge badge-recompensa">{rule.points ? 'puntos' : 'recompensa'}</span>
                          <span className="rule-item__desc">{rule.description}</span>
                          {rule.points !== 0 && rule.points !== undefined && (
                            <span className="rule-item__points">+{rule.points} pts</span>
                          )}
                        </div>
                        <button className="btn btn-icon btn-ghost" onClick={() => removeRule(rule.id, 'rewards')}>✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add rule form */}
              <div className="add-rule-form card">
                <h3 className="add-rule-form__title">Añadir Regla</h3>
                <div className="add-rule-form__row">
                  <select
                    className="form-select"
                    value={newRule.type}
                    onChange={(e) => setNewRule(r => ({ ...r, type: e.target.value }))}
                  >
                    <option value="punishment">🔴 Castigo</option>
                    <option value="reward">🟢 Recompensa</option>
                    <option value="points">🟡 Penalización de puntos</option>
                  </select>
                  {newRule.type === 'points' && (
                    <input
                      className="form-input points-input"
                      type="number"
                      placeholder="Pts"
                      value={newRule.points}
                      onChange={(e) => setNewRule(r => ({ ...r, points: parseInt(e.target.value) || 0 }))}
                    />
                  )}
                </div>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Describe la regla: Ej: El perdedor lava los platos"
                  value={newRule.description}
                  onChange={(e) => setNewRule(r => ({ ...r, description: e.target.value }))}
                  maxLength={120}
                  onKeyDown={(e) => { if (e.key === 'Enter') addRule(); }}
                />
                <button className="btn btn-success btn-sm" onClick={addRule} disabled={!newRule.description.trim()}>
                  + Añadir
                </button>
              </div>

              <div className="create-step__actions">
                <button className="btn btn-ghost" onClick={() => setStep(4)}>← Atrás</button>
                <button className="btn btn-primary btn-lg" onClick={handleCreate}>
                  ⚔️ Generar Torneo
                </button>
              </div>
            </div>
          )}

          {/* Step 6: Resultado + Compartir */}
          {step === 6 && shareResult && (
            <div className="create-step animate-scale-in share-step">
              <div className="share-success-icon">🎉</div>
              <h2 className="create-step__title">¡Torneo Creado!</h2>
              <p className="create-step__subtitle">
                <strong>"{name}"</strong> está listo para la guerra.
              </p>

              {shareResult.isOverLimit ? (
                <div className="share-overlimit">
                  <div className="share-overlimit__warning">
                    ⚠️ El torneo es demasiado grande para un enlace.
                    Descárgalo como archivo y compártelo manualmente.
                  </div>
                  <button className="btn btn-primary btn-lg" onClick={handleDownload}>
                    📥 Descargar Torneo (.json)
                  </button>
                </div>
              ) : (
                <div className="share-link-box">
                  <div className="share-link-box__preview">
                    <code>{shareResult.url?.substring(0, 80)}...</code>
                  </div>
                  <div className="share-link-box__actions">
                    <button className="btn btn-primary btn-lg" onClick={copyLink}>
                      📋 Copiar Enlace
                    </button>
                    {typeof navigator.share === 'function' && (
                      <button className="btn btn-success btn-lg" onClick={shareLink}>
                        📤 Compartir
                      </button>
                    )}
                    <button className="btn btn-secondary" onClick={handleDownload}>
                      📥 .json
                    </button>
                  </div>
                </div>
              )}

              <button className="btn btn-primary btn-lg go-to-tournament-btn" onClick={goToTournament}>
                🏆 Ir al Torneo →
              </button>
            </div>
          )}
        </div>
      </div>

      {showToast && <div className="toast">✅ ¡Enlace copiado!</div>}
    </>
  );
}
