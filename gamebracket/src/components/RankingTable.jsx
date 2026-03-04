import './RankingTable.css';

export default function RankingTable({ ranking }) {
  if (!ranking || ranking.length === 0) {
    return (
      <div className="ranking-empty">
        <span className="ranking-empty__icon">📊</span>
        <p>Aún no hay datos de ranking. Introduce resultados para ver la clasificación.</p>
      </div>
    );
  }

  return (
    <div className="ranking-wrapper">
      {/* Podium (Top 3) */}
      {ranking.length >= 3 && (
        <div className="podium">
          {[1, 0, 2].map((pos) => {
            const player = ranking[pos];
            if (!player) return null;
            const medals = ['🥇', '🥈', '🥉'];
            return (
              <div key={player.id} className={`podium__place podium__place--${pos + 1}`}>
                <div className="podium__medal">{medals[pos]}</div>
                <div className="podium__name">{player.name}</div>
                <div className="podium__points">{player.points} pts</div>
                <div className="podium__bar" />
              </div>
            );
          })}
        </div>
      )}

      {/* Full Table */}
      <div className="ranking-table-wrapper">
        <table className="ranking-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Jugador</th>
              <th>V</th>
              <th>D</th>
              <th>Pts</th>
              <th>MVP</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((player, i) => (
              <tr key={player.id} className={i < 3 ? `top-${i + 1}` : ''}>
                <td className="ranking-table__pos">{i + 1}</td>
                <td className="ranking-table__name">{player.name}</td>
                <td>{player.wins}</td>
                <td>{player.losses}</td>
                <td className="ranking-table__pts">{player.points}</td>
                <td>{player.mvps > 0 ? `⭐ ${player.mvps}` : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
