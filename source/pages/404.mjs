/* Page 404 : « Ce bien n'est plus sur le marché. » Tableau à clés au crochet vide. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="page-ouv introuvable ecran" id="debut">
  ${c.media({ nom: 'grok/tableau-cles', alt: c.s('introuvable.alt'), cadrage: '68% 45%', cadrageMobile: '70% 45%', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="crochet"' })}
  <div class="introuvable-texte">
    <h1 class="page-titre"><span class="page-ligne"><span>${c.t('introuvable.titre')}</span></span></h1>
    <p class="page-anime" data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="page-anime">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
