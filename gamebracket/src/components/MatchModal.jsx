import './MatchModal.css';
import { useState } from 'react';
import { generateId } from '../utils/bracketGenerator';

export default function MatchModal({ match, rules, onSave, onClose }) {
  const [score1, setScore1] = useState(match.score1 ?? '');
  const [score2, setScore2] = useState(match.score2 ?? '');
  const [mvp, setMvp] = useState(match.mvp || '');
  const [activatedRules, setActivatedRules] = useState(match.activatedRules || []);

  const t1 = match.team1;
  const t2 = match.team2;

  if (!t1 || !t2) return null;

  const allRules = [
    ...(rules.punishments || []).map(r => ({ ...r, _category: 'castigo' })),
    ...(rules.rewards || []).map(r => ({ ...r, _category: 'recompensa' })),
  ];

  const toggleRule = (rule, targetTeamId) => {
    setActivatedRules(prev => {
      const exists = prev.find(a => a.ruleId === rule.id && a.targetTeamId === targetTeamId);
      if (exists) return prev.filter(a => !(a.ruleId === rule.id && a.targetTeamId === targetTeamId));
      return [...prev, { id: generateId(), ruleId: rule.id, targetTeamId }];
    });
  };

  const isRuleActive = (ruleId, targetTeamId) =>
    activatedRules.some(a => a.ruleId === ruleId && a.targetTeamId === targetTeamId);

  const handleSave = () => {
    const s1 = score1 === '' ? null : score1;
    const s2 = score2 === '' ? null : score2;

    let winner = null;
    const s1Num = parseInt(s1);
    const s2Num = parseInt(s2);
    if (!isNaN(s1Num) && !isNaN(s2Num)) {
      if (s1Num > s2Num) winner = t1.id;
      else if (s2Num > s1Num) winner = t2.id;
    }

    onSave({
      score1: s1,
      score2: s2,
      winner,
      mvp: mvp || null,
      activatedRules,
      completed: s1 !== null && s2 !== null,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__title">📝 Resultado</h2>
          <button className="btn btn-icon btn-ghost" onClick={onClose}>✕</button>
        </div>

        <div className="modal__body">
          {/* Scores */}
          <div className="modal-scores">
            <div className="modal-scores__player">
              <span className="modal-scores__name">{t1.name}</span>
              <input className="modal-scores__input form-input" type="number" min="0" placeholder="0"
                value={score1} onChange={(e) => setScore1(e.target.value)} id="score-team1" />
            </div>
            <span className="modal-scores__vs">VS</span>
            <div className="modal-scores__player">
              <span className="modal-scores__name">{t2.name}</span>
              <input className="modal-scores__input form-input" type="number" min="0" placeholder="0"
                value={score2} onChange={(e) => setScore2(e.target.value)} id="score-team2" />
            </div>
          </div>

          {/* MVP */}
          <div className="form-group">
            <label className="form-label">⭐ MVP (Opcional)</label>
            <select className="form-select" value={mvp} onChange={(e) => setMvp(e.target.value)}>
              <option value="">Sin MVP</option>
              <option value={t1.id}>{t1.name}</option>
              <option value={t2.id}>{t2.name}</option>
            </select>
          </div>

          {/* Rules Checklist */}
          {allRules.length > 0 && (
            <div className="modal-rules">
              <h3 className="modal-rules__title">🎯 Castigos y Recompensas</h3>
              <p className="modal-rules__hint">Marca las reglas activadas y para quién.</p>
              <div className="modal-rules__list">
                {allRules.map(rule => (
                  <div key={rule.id} className="modal-rule">
                    <div className="modal-rule__info">
                      <span className={`badge badge-${rule._category}`}>{rule._category}</span>
                      <span className="modal-rule__desc">{rule.description}</span>
                      {rule.points ? <span className="modal-rule__pts">{rule.points > 0 ? '+' : ''}{rule.points}pts</span> : null}
                    </div>
                    <div className="modal-rule__targets">
                      <button type="button"
                        className={`modal-rule__target-btn ${isRuleActive(rule.id, t1.id) ? 'active' : ''}`}
                        onClick={() => toggleRule(rule, t1.id)}>{t1.name}</button>
                      <button type="button"
                        className={`modal-rule__target-btn ${isRuleActive(rule.id, t2.id) ? 'active' : ''}`}
                        onClick={() => toggleRule(rule, t2.id)}>{t2.name}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="modal__footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleSave}>💾 Guardar</button>
        </div>
      </div>
    </div>
  );
}
