import './BracketNode.css';
import React from 'react';

const BracketNode = React.memo(function BracketNode({ match, isEditMode, onClick }) {
  if (!match) return null;

  const t1 = match.team1;
  const t2 = match.team2;
  const isEmpty = !t1 && !t2;
  const isBye = t1?.isBye || t2?.isBye;
  const isCompleted = match.completed;

  return (
    <div
      className={`match-node ${isCompleted ? 'completed' : ''} ${isEditMode && !isEmpty && !isBye && t1 && t2 ? 'editable' : ''}`}
      onClick={() => {
        if (isEditMode && !isEmpty && !isBye && t1 && t2) onClick?.();
      }}
    >
      {/* Team 1 */}
      <div className={`match-node__player ${match.winner === t1?.id ? 'winner' : ''} ${t1?.isBye ? 'bye' : ''}`}>
        <span className="match-node__name">{t1?.name || 'Por determinar'}</span>
        <span className="match-node__score">{match.score1 ?? '-'}</span>
      </div>

      <div className="match-node__vs">vs</div>

      {/* Team 2 */}
      <div className={`match-node__player ${match.winner === t2?.id ? 'winner' : ''} ${t2?.isBye ? 'bye' : ''}`}>
        <span className="match-node__name">{t2?.name || 'Por determinar'}</span>
        <span className="match-node__score">{match.score2 ?? '-'}</span>
      </div>

      {/* MVP */}
      {match.mvp && (
        <div className="match-node__mvp">
          ⭐ MVP: {match.team1?.id === match.mvp ? match.team1?.name : match.team2?.name}
        </div>
      )}

      {/* Activated Rules */}
      {match.activatedRules?.length > 0 && (
        <div className="match-node__rules-count">
          🎯 {match.activatedRules.length} {match.activatedRules.length === 1 ? 'regla' : 'reglas'}
        </div>
      )}

      {/* Edit hint */}
      {isEditMode && !isEmpty && !isBye && t1 && t2 && !isCompleted && (
        <div className="match-node__edit-hint">📝 Click para añadir resultado</div>
      )}
    </div>
  );
});

export default BracketNode;
