/**
 * Tournament Importer – Importa un torneo desde archivo .json
 * @returns {Promise<{tournament: object|null, error: string|null}>}
 */
export function importTournament(file) {
  return new Promise((resolve) => {
    if (!file) {
      resolve({ tournament: null, error: 'No se seleccionó ningún archivo.' });
      return;
    }

    if (!file.name.endsWith('.json')) {
      resolve({ tournament: null, error: 'El archivo debe ser de tipo .json' });
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const tournament = JSON.parse(e.target.result);
        if (!tournament.name || !tournament.bracket) {
          resolve({ tournament: null, error: 'El archivo no contiene un torneo válido de GameBracket.' });
          return;
        }
        resolve({ tournament, error: null });
      } catch {
        resolve({ tournament: null, error: 'No se pudo leer el archivo. Comprueba que sea un JSON válido.' });
      }
    };

    reader.onerror = () => {
      resolve({ tournament: null, error: 'Error al leer el archivo.' });
    };

    reader.readAsText(file);
  });
}
