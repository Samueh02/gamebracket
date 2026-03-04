/**
 * Tournament Exporter – Descarga el torneo como archivo .json
 */

export function exportTournament(tournament) {
  const json = JSON.stringify(tournament, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `${tournament.name?.replace(/\s+/g, '_') || 'torneo'}_gamebracket.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
