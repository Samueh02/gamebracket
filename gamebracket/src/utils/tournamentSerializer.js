/**
 * Tournament Serializer – Comprime el estado del torneo en un string para URL
 * Usa lz-string para compresión eficiente
 */
import LZString from 'lz-string';

const URL_MAX_SAFE_LENGTH = 2000;

/**
 * Serializa un torneo a un string comprimido apto para URL
 * @returns {{ encoded: string, isOverLimit: boolean, rawLength: number }}
 */
export function serializeTournament(tournament) {
  const json = JSON.stringify(tournament);
  const encoded = LZString.compressToEncodedURIComponent(json);
  return {
    encoded,
    isOverLimit: encoded.length > URL_MAX_SAFE_LENGTH,
    rawLength: encoded.length,
  };
}

/**
 * Genera la URL compartible completa
 * @returns {{ url: string, isOverLimit: boolean, rawLength: number }}
 */
export function generateShareUrl(tournament, mode = 'view') {
  const { encoded, isOverLimit, rawLength } = serializeTournament(tournament);
  const base = window.location.origin;
  const url = `${base}/torneo?data=${encoded}&mode=${mode}`;
  return { url, isOverLimit, rawLength };
}
