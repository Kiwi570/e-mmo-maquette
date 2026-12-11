/* Pictogrammes au trait, dessinés en code (viewBox 48 × 48) : même famille que la maison du logo.
   Ils remplacent les photos de banque d'images du blog et illustrent les missions. */
import { brut } from '../../outils/gabarit.mjs';

const TRAITS = {
  /* Rubriques des articles. */
  acheter: 'M17 24 a7 7 0 1 1 0.01 0 M24 24 H42 M36 24 v6 M31 24 v4',
  louer: 'M12 42 V20 a12 12 0 0 1 24 0 V42 Z M12 42 H36 M29 31 h0.01 M18 20 H30',
  investir: 'M6 40 H42 M8 34 L18 24 L26 29 L40 14 M33 14 H40 V21',
  reglementation: 'M13 6 H29 L37 14 V42 H13 Z M29 6 V14 H37 M18 22 H32 M18 28 H32 M18 34 H26',
  /* Un pictogramme par article (sujet). */
  cle: 'M17 24 a7 7 0 1 1 0.01 0 M24 24 H42 M36 24 v6 M31 24 v4',
  contrat: 'M13 6 H29 L37 14 V42 H13 Z M29 6 V14 H37 M18 22 H32 M18 28 H32 M18 34 H26',
  courbe: 'M6 40 H42 M8 34 L18 24 L26 29 L40 14 M33 14 H40 V21',
  alerte: 'M24 7 L43 40 H5 Z M24 19 V29 M24 34.5 V35',
  stylo: 'M12 36 L15 27 L33 9 L39 15 L21 33 Z M15 27 L21 33 M8 42 H40',
  balance: 'M24 8 V40 M15 40 H33 M9 14 H39 M9 14 L4 27 H14 Z M39 14 L34 27 H44 Z',
  duo: 'M4 40 V25 L14 17 L24 25 V40 Z M24 40 V25 L34 17 L44 25 V40 Z M12 40 V32 H16 V40 M32 40 V32 H36 V40',
  pieces: 'M10 36 a14 5 0 1 0 28 0 a14 5 0 1 0 -28 0 M10 36 V28 M38 36 V28 M10 28 a14 5 0 1 0 28 0 a14 5 0 1 0 -28 0 M10 28 V20 M38 28 V20 M10 20 a14 5 0 1 0 28 0 a14 5 0 1 0 -28 0',
  question: 'M24 24 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M18.5 19 a5.5 5.5 0 1 1 7.5 5.2 c-1.6 .8 -2 1.8 -2 3.8 M24 33.5 V34',
  registre: 'M9 6 H29 V42 H9 Z M14 14 H24 M14 20 H24 M14 26 H20 M36 31 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M33 31 L35.5 33.5 L39.5 28.5',
  porte: 'M12 42 V20 a12 12 0 0 1 24 0 V42 Z M12 42 H36 M29 31 h0.01 M18 20 H30',
  /* Missions de gestion et de conciergerie. */
  coordination: 'M8 12 H40 V40 H8 Z M8 20 H40 M16 8 V14 M32 8 V14 M17 30 L22 35 L31 26',
  travaux: 'M8 10 H34 V20 H8 Z M34 15 H40 V27 H22 V32 M19 32 H25 V42 H19 Z',
  controle: 'M4 24 C12 12 36 12 44 24 C36 36 12 36 4 24 Z M24 24 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0',
  occupants: 'M8 16 H36 M30 10 L36 16 L30 22 M40 32 H12 M18 26 L12 32 L18 38',
};

export const RUBRIQUE_PICTO = { acheter: 'acheter', louer: 'louer', investir: 'investir', reglementation: 'reglementation' };

/** Pictogramme au trait (chemins séparés pour un tracé qui se dessine). */
export function picto(nom, classe = 'picto') {
  const d = TRAITS[nom] || TRAITS.acheter;
  const chemins = d.split(/(?=M)/).map((x) => `<path d="${x.trim()}"/>`).join('');
  return brut(`<svg class="${classe}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${chemins}</svg>`);
}
