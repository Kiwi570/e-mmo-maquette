/* La maison bruxelloise du moment de l'accueil : façade dessinée (viewBox 600 × 760), fenêtres-boutons posées par-dessus.
   Chaque ouverture est décrite une fois ici (géométrie) ; les textes viennent de donnees/maison.json. */
import { brut } from '../../outils/gabarit.mjs';

export const W = 600, H = 760;
/* Géométrie des ouvertures : x, y, largeur, hauteur dans le dessin. */
export const OUVERTURES = {
  conseils:     { x: 270, y: 60,  w: 60,  h: 50 },
  louer:        { x: 115, y: 322, w: 90,  h: 150 },
  gerer:        { x: 255, y: 322, w: 90,  h: 150 },
  conciergerie: { x: 395, y: 322, w: 90,  h: 150 },
  vendre:       { x: 92,  y: 552, w: 136, h: 150 },
  porte:        { x: 262, y: 540, w: 76,  h: 212 },
  estimer:      { x: 372, y: 552, w: 136, h: 150 },
};

const r = (n) => Math.round(n * 100) / 100;

/* Intérieur d'une fenêtre éclairée : une silhouette par métier. */
const DEDANS = {
  conseils: (o) => `<path d="M${o.x + 30} ${o.y + 14} v10 m-9 0 h18 l-4 10 h-10 z"/>`,
  louer: (o) => `<rect x="${o.x + 8}" y="${o.y + 86}" width="${o.w - 16}" height="4"/><rect x="${o.x + 8}" y="${o.y + 112}" width="${o.w - 16}" height="4"/><rect x="${o.x + 14}" y="${o.y + 94}" width="8" height="18"/><rect x="${o.x + 25}" y="${o.y + 96}" width="6" height="16"/><rect x="${o.x + 58}" y="${o.y + 92}" width="9" height="20"/>`,
  gerer: (o) => `<rect x="${o.x + 14}" y="${o.y + 104}" width="${o.w - 28}" height="5"/><rect x="${o.x + 20}" y="${o.y + 109}" width="4" height="32"/><rect x="${o.x + o.w - 24}" y="${o.y + 109}" width="4" height="32"/><path d="M${o.x + 34} ${o.y + 104} v-16 h22 v16"/><circle cx="${o.x + 45}" cy="${o.y + 40}" r="9"/><path d="M${o.x + 45} ${o.y + 49} v14"/>`,
  conciergerie: (o) => `<path d="M${o.x + 26} ${o.y + 150} L${o.x + 40} ${o.y + 66} M${o.x + 52} ${o.y + 150} L${o.x + 64} ${o.y + 66} M${o.x + 31} ${o.y + 122} H${o.x + 56} M${o.x + 34} ${o.y + 100} H${o.x + 59} M${o.x + 37} ${o.y + 80} H${o.x + 62}" fill="none" stroke-width="4"/>`,
  vendre: (o) => `<path d="M${o.x + 104} ${o.y + 18} v14 m-12 0 h24 l-5 14 h-14 z"/><rect x="${o.x + 92}" y="${o.y + 112}" width="30" height="38"/>`,
  estimer: (o) => `<rect x="${o.x + 18}" y="${o.y + 104}" width="${o.w - 36}" height="5"/><path d="M${o.x + 40} ${o.y + 104} v-20 l8 -12 l8 12 v20"/><circle cx="${o.x + 98}" cy="${o.y + 90}" r="12"/><rect x="${o.x + 95}" y="${o.y + 100}" width="6" height="8"/><path d="M${o.x + 68} ${o.y + 14} v22 m-10 0 h20 l-4 10 h-12 z"/>`,
};

/* Croisillons d'une fenêtre. */
function croisillons(o, cle) {
  if (cle === 'vendre' || cle === 'estimer') return `<path class="m-croisillon" d="M${o.x + o.w / 2} ${o.y} V${o.y + o.h} M${o.x} ${o.y + 40} H${o.x + o.w}"/>`;
  if (cle === 'conseils') return `<path class="m-croisillon" d="M${o.x + o.w / 2} ${o.y} V${o.y + o.h}"/>`;
  return `<path class="m-croisillon" d="M${o.x + o.w / 2} ${o.y} V${o.y + o.h} M${o.x} ${o.y + 52} H${o.x + o.w}"/>`;
}

function fenetre(cle, affiches) {
  const o = OUVERTURES[cle];
  if (cle === 'porte') {
    return `<g class="m-fen m-porte" data-f="porte">
      <path class="m-cadre" d="M${o.x - 8} ${o.y + o.h} V${o.y + 38} A${o.w / 2 + 8} 46 0 0 1 ${o.x + o.w + 8} ${o.y + 38} V${o.y + o.h} Z"/>
      <path class="m-vitre m-couloir" d="M${o.x} ${o.y + o.h} V${o.y + 38} A${o.w / 2} 38 0 0 1 ${o.x + o.w} ${o.y + 38} V${o.y + o.h} Z"/>
      <path class="m-dedans" d="M${o.x + 38} ${o.y + 70} v14 m-10 0 h20 l-4 9 h-12 z M${o.x + 22} ${o.y + 212} L${o.x + 30} ${o.y + 150} H${o.x + 46} L${o.x + 54} ${o.y + 212}"/>
      <path class="m-imposte" d="M${o.x} ${o.y + 46} V${o.y + 38} A${o.w / 2} 38 0 0 1 ${o.x + o.w} ${o.y + 38} V${o.y + 46} Z"/>
      <path class="m-croisillon" d="M${o.x} ${o.y + 46} H${o.x + o.w} M${o.x + o.w / 2} ${o.y} V${o.y + 46}"/>
      <g class="m-battant"><g class="m-battant-in">
        <rect class="m-bois" x="${o.x}" y="${o.y + 46}" width="${o.w}" height="${o.h - 46}"/>
        <rect class="m-panneau" x="${o.x + 10}" y="${o.y + 60}" width="${o.w - 20}" height="58" rx="3"/>
        <rect class="m-panneau" x="${o.x + 10}" y="${o.y + 130}" width="${o.w - 20}" height="66" rx="3"/>
        <circle class="m-laiton" cx="${o.x + o.w - 14}" cy="${o.y + 128}" r="4"/>
        <rect class="m-laiton" x="${o.x + 30}" y="${o.y + 50}" width="16" height="5" rx="2"/>
      </g></g>
    </g>`;
  }
  const affiche = cle === 'vendre' ? affiches.vendre : cle === 'louer' ? affiches.louer : '';
  const ax = cle === 'vendre' ? o.x + 10 : o.x + 10, ay = cle === 'vendre' ? o.y + 54 : o.y + 60, aw = cle === 'vendre' ? 70 : 70, ah = 34;
  return `<g class="m-fen" data-f="${cle}">
    <ellipse class="m-halo-fen" cx="${o.x + o.w / 2}" cy="${o.y + o.h / 2}" rx="${o.w * 0.95}" ry="${o.h * 0.8}"/>
    <rect class="m-cadre" x="${o.x - 6}" y="${o.y - 6}" width="${o.w + 12}" height="${o.h + 12}" rx="${cle === 'conseils' ? 4 : 3}"/>
    <rect class="m-vitre" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}"/>
    <rect class="m-lumiere" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}"/>
    <g class="m-dedans">${DEDANS[cle](o)}</g>
    ${croisillons(o, cle)}
    ${affiche ? `<g class="m-affiche"><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="2"/><text x="${ax + aw / 2}" y="${ay + 15}" text-anchor="middle" class="m-affiche-titre">${affiche}</text><text x="${ax + aw / 2}" y="${ay + 27}" text-anchor="middle" class="m-affiche-tel">E-MMO · 0486 13 92 59</text></g>` : ''}
  </g>`;
}

/* Fenêtres du 2e étage : décor, jamais des boutons. */
function decor() {
  return [125, 265, 405].map((x, i) => `<g class="m-deco"><rect class="m-cadre" x="${x - 6}" y="${150 - 6}" width="82" height="132" rx="3"/><rect class="m-vitre" x="${x}" y="150" width="70" height="120"/><path class="m-croisillon" d="M${x + 35} 150 V270 M${x} 196 H${x + 70}"/>${i === 1 ? `<path class="m-rideau" d="M${x} 150 h22 c-6 40 -2 80 4 120 h-26 z M${x + 70} 150 h-22 c6 40 2 80 -4 120 h26 z"/>` : ''}</g>`).join('');
}

/* Le dessin complet. */
export function facade(affiches) {
  const balcons = [115, 255, 395].map((x) => `<g class="m-balcon"><rect x="${x - 14}" y="472" width="118" height="5"/><rect x="${x - 14}" y="502" width="118" height="4"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${x - 10 + i * 10}" y="477" width="2" height="25"/>`).join('')}</g>`).join('');
  const etoiles = [[40, 40], [130, 18], [560, 60], [520, 22], [20, 140], [585, 170], [210, 12], [400, 14]].map(([x, y], i) => `<circle class="m-etoile" style="--i:${i}" cx="${x}" cy="${y}" r="${i % 3 === 0 ? 2.2 : 1.5}"/>`).join('');
  const briques = Array.from({ length: 26 }, (_, i) => `<path d="M60 ${142 + i * 15} H540"/>`).join('');
  const svg = `<svg class="maison-svg" data-audit-ignorer viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
  <defs><radialGradient id="m-halo-g"><stop offset="0" stop-color="#F4CF86" stop-opacity=".55"/><stop offset="1" stop-color="#F4CF86" stop-opacity="0"/></radialGradient></defs>
  <g class="m-ciel">${etoiles}</g>
  <path class="m-voisin" d="M0 230 H58 V760 H0 Z M0 230 L30 200 H58"/>
  <path class="m-voisin" d="M542 270 H600 V760 H542 Z"/>
  <path class="m-toit" d="M68 122 L96 44 H504 L532 122 Z"/>
  <path class="m-cheminee" d="M140 60 V20 h26 v40 Z M434 60 V24 h26 v36 Z"/>
  <path class="m-pierre" d="M256 114 V66 L300 38 L344 66 V114 Z"/>
  <rect class="m-brique" x="60" y="128" width="480" height="392"/>
  <g class="m-joints">${briques}</g>
  <rect class="m-pierre" x="48" y="112" width="504" height="18" rx="2"/>
  <rect class="m-pierre" x="60" y="292" width="480" height="9"/>
  <rect class="m-socle" x="60" y="520" width="480" height="240"/>
  <path class="m-socle-joints" d="M60 600 H92 M228 600 H254 M346 600 H372 M508 600 H540 M60 680 H92 M228 680 H254 M346 680 H372 M508 680 H540"/>
  <rect class="m-pierre" x="52" y="512" width="496" height="12" rx="2"/>
  ${decor()}
  ${['conseils', 'louer', 'gerer', 'conciergerie', 'vendre', 'estimer', 'porte'].map((k) => fenetre(k, affiches)).join('')}
  ${balcons}
  <rect class="m-trottoir" x="0" y="752" width="${W}" height="8"/>
  <g class="m-reverbere"><rect x="572" y="420" width="5" height="332"/><path d="M561 404 h27 l-5 18 h-17 z"/><circle class="m-halo" cx="574" cy="414" r="46" fill="url(#m-halo-g)"/></g>
</svg>`;
  return brut(svg);
}

/* Boutons posés par-dessus le dessin, en % du cadre (centre, largeur, hauteur). */
export function boutons(fenetres, actif) {
  return fenetres.map((f) => {
    const o = OUVERTURES[f.id];
    const st = `--x:${r(((o.x + o.w / 2) / W) * 100)}%;--y:${r(((o.y + o.h / 2) / H) * 100)}%;--l:${r((o.w / W) * 100)}%;--h:${r((o.h / H) * 100)}%`;
    return { f, st, actif: f.id === actif };
  });
}
