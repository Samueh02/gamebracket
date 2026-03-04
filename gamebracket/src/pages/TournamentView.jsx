import './TournamentView.css';
import { useEffect, useState, useCallback, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { parseTournament } from '../utils/tournamentParser';
import { serializeTournament, generateShareUrl } from '../utils/tournamentSerializer';
import { exportTournament } from '../utils/tournamentExporter';
import { advanceWinners } from '../utils/bracketGenerator';
import { calculateEliminationRanking, calculateLeagueRanking } from '../utils/rankingEngine';
import { getGameConfig } from '../utils/gamesConfig';
import tournamentStorage from '../services/tournamentStorage';
import BracketTree from '../components/BracketTree';
import MatchModal from '../components/MatchModal';
import RankingTable from '../components/RankingTable';

export default function TournamentView() {
  const [searchParams] = useSearchParams();
  const [tournament, setTournament] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('bracket');
  const [editMatch, setEditMatch] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const mode = searchParams.get('mode') || 'view';
  const isEditMode = mode === 'edit';

  useEffect(() => {
    const data = searchParams.get('data');
    if (data) {
      const { tournament: t, error: err } = parseTournament(data);
      if (err) setError(err);
      else { setTournament(t); tournamentStorage.saveLastTournament(t); }
    } else {
      const last = tournamentStorage.loadLastTournament();
      if (last) setTournament(last);
      else setError('No se encontraron datos del torneo. Crea uno o comparte un enlace válido.');
    }
  }, [searchParams]);

  const ranking = useMemo(() => {
    if (!tournament) return [];
    if (tournament.bracket.type === 'single_elimination') {
      return calculateEliminationRanking(tournament.bracket, tournament.rules);
    }
    return calculateLeagueRanking(tournament.bracket, tournament.rules);
  }, [tournament]);

  const handleSaveMatch = useCallback((roundIndex, matchIndex, updates) => {
    setTournament(prev => {
      const newT = JSON.parse(JSON.stringify(prev));
      const match = newT.bracket.rounds[roundIndex].matches[matchIndex];
      Object.assign(match, updates);

      if (newT.bracket.type === 'single_elimination') {
        newT.bracket = advanceWinners(newT.bracket);
      }

      tournamentStorage.saveLastTournament(newT);

      const { encoded, isOverLimit } = serializeTournament(newT);
      if (!isOverLimit) {
        const newUrl = `${window.location.pathname}?data=${encoded}&mode=${mode}`;
        window.history.replaceState(null, '', newUrl);
      }

      return newT;
    });
    setEditMatch(null);
    toast('✅ Resultado guardado');
  }, [mode]);

  const toast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const handleCopyLink = async () => {
    if (!tournament) return;
    const { url, isOverLimit } = generateShareUrl(tournament, 'view');
    if (isOverLimit) { toast('⚠️ Enlace demasiado largo. Descarga el .json'); return; }
    await navigator.clipboard.writeText(url);
    toast('📋 ¡Enlace copiado!');
  };

  const handleShare = async () => {
    if (!tournament) return;
    const { url, isOverLimit } = generateShareUrl(tournament, 'view');
    if (isOverLimit) { toast('⚠️ Enlace demasiado largo'); return; }
    if (navigator.share) {
      try { await navigator.share({ title: `🏆 ${tournament.name}`, text: `¡Mira el torneo "${tournament.name}" en GameBracket!`, url }); }
      catch { /* cancelled */ }
    }
  };

  const handleDownload = () => { if (tournament) exportTournament(tournament); };

  if (error) {
    return (
      <div className="tournament-error">
        <Helmet><title>Error – GameBracket</title></Helmet>
        <div className="tournament-error__icon">😵</div>
        <h1>Enlace Inválido</h1>
        <p>{error}</p>
        <Link to="/crear" className="btn btn-primary">Crear un Torneo</Link>
      </div>
    );
  }

  if (!tournament) {
    return (
      <div className="tournament-loading">
        <div className="skeleton" style={{ width: '300px', height: '30px', marginBottom: '16px' }} />
        <div className="skeleton" style={{ width: '100%', height: '400px' }} />
      </div>
    );
  }

  const gameConfig = getGameConfig(tournament.game);
  const teamCount = tournament.teams?.filter(t => !t.isBye).length || 0;

  return (
    <>
      <Helmet>
        <title>{tournament.name} – GameBracket</title>
        <meta name="description" content={`Sigue el torneo "${tournament.name}" en GameBracket.`} />
      </Helmet>

      <div className="tournament-view">
        <div className="container">
          {/* Header */}
          <div className="tv-header animate-fade-in">
            <div className="tv-header__info">
              <span className="tv-header__game-badge" style={{ '--gc': gameConfig.color }}>
                {gameConfig.icon} {tournament.game}
              </span>
              <h1 className="tv-header__title">{tournament.name}</h1>
              <span className="tv-header__format">
                {tournament.format === 'single_elimination' ? '🏆 Eliminación Directa' : '📊 Liga'} ·{' '}
                {teamCount} {tournament.teamSize > 1 ? 'equipos' : 'jugadores'}
              </span>
              {!isEditMode && (
                <span className="tv-header__viewmode">👁️ Modo Visualización</span>
              )}
            </div>
            <div className="tv-header__actions">
              <button className="btn btn-primary btn-sm" onClick={handleCopyLink}>📋 Copiar Link</button>
              {typeof navigator.share === 'function' && (
                <button className="btn btn-success btn-sm" onClick={handleShare}>📤 Compartir</button>
              )}
              <button className="btn btn-ghost btn-sm" onClick={handleDownload}>📥 .json</button>
            </div>
          </div>

          {/* Rules Banner */}
          {(tournament.rules?.punishments?.length > 0 || tournament.rules?.rewards?.length > 0) && (
            <div className="tv-rules-banner animate-fade-in">
              <h3 className="tv-rules-banner__title">🎯 Reglas del Torneo</h3>
              <div className="tv-rules-banner__list">
                {(tournament.rules.punishments || []).map(rule => (
                  <div key={rule.id} className="tv-rules-banner__item">
                    <span className="badge badge-castigo">castigo</span>
                    <span>{rule.description}</span>
                    {rule.points ? <span className="tv-rules-banner__pts">{rule.points}pts</span> : null}
                  </div>
                ))}
                {(tournament.rules.rewards || []).map(rule => (
                  <div key={rule.id} className="tv-rules-banner__item">
                    <span className="badge badge-recompensa">recompensa</span>
                    <span>{rule.description}</span>
                    {rule.points ? <span className="tv-rules-banner__pts">+{rule.points}pts</span> : null}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="tv-tabs">
            <button className={`tv-tab ${activeTab === 'bracket' ? 'active' : ''}`} onClick={() => setActiveTab('bracket')}>
              🏆 Bracket
            </button>
            <button className={`tv-tab ${activeTab === 'ranking' ? 'active' : ''}`} onClick={() => setActiveTab('ranking')}>
              📊 Ranking
            </button>
          </div>

          {/* Tab Content */}
          <div className="tv-content animate-fade-in">
            {activeTab === 'bracket' && (
              <BracketTree
                bracket={tournament.bracket}
                isEditMode={isEditMode}
                onMatchClick={(roundIndex, matchIndex) => {
                  if (isEditMode) {
                    setEditMatch({ roundIndex, matchIndex, match: tournament.bracket.rounds[roundIndex].matches[matchIndex] });
                  }
                }}
              />
            )}
            {activeTab === 'ranking' && <RankingTable ranking={ranking} />}
          </div>
        </div>
      </div>

      {editMatch && (
        <MatchModal
          match={editMatch.match}
          rules={tournament.rules || { punishments: [], rewards: [] }}
          onSave={(updates) => handleSaveMatch(editMatch.roundIndex, editMatch.matchIndex, updates)}
          onClose={() => setEditMatch(null)}
        />
      )}

      {showToast && <div className="toast">{toastMsg}</div>}
    </>
  );
}
