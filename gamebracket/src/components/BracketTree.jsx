import './BracketTree.css';
import React from 'react';
import BracketNode from './BracketNode';

const BracketTree = React.memo(function BracketTree({ bracket, isEditMode, onMatchClick }) {
  if (!bracket || !bracket.rounds) return null;

  const isLeague = bracket.type === 'league';

  if (isLeague) {
    return (
      <div className="bracket-league">
        {bracket.rounds.map((round, ri) => (
          <div key={ri} className="bracket-league__round">
            <h3 className="bracket-league__round-title">{round.name}</h3>
            <div className="bracket-league__matches">
              {round.matches.map((match, mi) => (
                <BracketNode
                  key={match.id}
                  match={match}
                  isEditMode={isEditMode}
                  onClick={() => onMatchClick(ri, mi)}
                  isLeague
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Elimination bracket
  return (
    <div className="bracket-tree">
      <div className="bracket-tree__scroll">
        <div className="bracket-tree__rounds">
          {bracket.rounds.map((round, ri) => (
            <div key={ri} className="bracket-tree__round">
              <div className="bracket-tree__round-title">{round.name}</div>
              <div className="bracket-tree__matches">
                {round.matches.map((match, mi) => (
                  <BracketNode
                    key={match.id}
                    match={match}
                    isEditMode={isEditMode}
                    onClick={() => onMatchClick(ri, mi)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default BracketTree;
