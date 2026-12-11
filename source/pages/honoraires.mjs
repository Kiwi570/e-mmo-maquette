/* Honoraires : ouverture « prix en très grand », la grille en ticket, le calcul de la commission de location, l'offert. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'honoraires', fichier: 'honoraires', imagePartage: 'grok/signature-1168.webp' };

export default (c) => html`
<section class="page-ouv ouv-honoraires ecran" id="debut">
  <div class="ph-texte">
    <p class="surtitre page-anime">${c.t('honoraires.surtitre')}</p>
    <p class="ph-prix page-anime" data-prix aria-hidden="true">${c.t('honoraires.prix')}</p>
    <h1 class="page-titre"><span class="page-ligne"><span>${c.t('honoraires.titre1')}</span></span><span class="page-ligne"><span>${c.t('honoraires.titre2')}</span></span></h1>
    <p class="page-anime ph-intro masque-ecran-bas">${c.t('honoraires.texte')}</p>
    <p class="page-anime">${c.lien('contact', { params: 'sujet=estimation', classe: 'bouton', texte: c.t('honoraires.action'), attrs: 'data-action-principale' })}</p>
    <p class="page-anime petit" data-info-cle>${c.t('honoraires.info')}</p>
  </div>
  ${c.media({ nom: 'grok/signature', alt: c.s('honoraires.alt'), cadrage: '50% 50%', cadrageMobile: '50% 45%', priorite: true, classe: 'ph-media', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="grille fond-pierre" id="grille">
  <div class="grille-tete">
    <p class="surtitre">${c.t('honoraires.grille.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('honoraires.grille.titre')}</h2>
  </div>
  <div class="ticket" data-effet="ticket" data-visuel>
    <p class="ticket-tete">${c.t('honoraires.grille.ticket')}</p>
    <dl>
      ${[1, 2, 3, 4, 5].map((i) => html`<div class="ticket-ligne"><dt>${c.t(`honoraires.grille.l${i}`)}</dt><dd><span class="ticket-prix" data-prix>${c.t(`honoraires.grille.p${i}`)}</span><span class="ticket-note">${c.t(`honoraires.grille.n${i}`)}</span></dd></div>`)}
    </dl>
  </div>
</section>

<section class="calcul" id="calcul">
  <div class="calcul-texte">
    <p class="surtitre">${c.t('honoraires.calcul.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('honoraires.calcul.titre')}</h2>
    <p data-anime>${c.t('honoraires.calcul.texte')}</p>
    <div class="champ calcul-champ">
      <label for="loyer">${c.t('honoraires.calcul.libelle')}</label>
      <input id="loyer" name="loyer" type="number" inputmode="numeric" min="300" max="10000" step="10" value="1321">
      <input id="loyer-curseur" type="range" min="300" max="5000" step="10" value="1321" aria-label="${c.s('honoraires.calcul.libelle')}">
    </div>
    <p class="petit">${c.t('honoraires.calcul.exemple')}</p>
  </div>
  <div class="calcul-resultat" data-effet="calcul" data-visuel aria-live="polite">
    <p class="calcul-l"><span>${c.t('honoraires.calcul.htva')}</span><span class="calcul-v" data-calcul="htva" data-prix>1 321,00 €</span></p>
    <p class="calcul-l"><span>${c.t('honoraires.calcul.tva')}</span><span class="calcul-v" data-calcul="tva" data-prix>277,41 €</span></p>
    <p class="calcul-l calcul-total"><span>${c.t('honoraires.calcul.tvac')}</span><span class="calcul-v" data-calcul="tvac" data-prix>1 598,41 €</span></p>
    <p class="calcul-barre" aria-hidden="true"><span class="calcul-barre-htva"></span><span class="calcul-barre-tva"></span></p>
    <p class="petit">${c.t('honoraires.calcul.note')}</p>
  </div>
</section>

<section class="offert fond-marine" id="offert">
  <div class="tampon" data-effet="tampon-offert" data-visuel aria-hidden="true"><span>${c.t('honoraires.offert.tampon')}</span></div>
  <div>
    <p class="surtitre">${c.t('honoraires.offert.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('honoraires.offert.titre')}</h2>
    <p data-anime>${c.t('honoraires.offert.texte')}</p>
  </div>
</section>

<section class="carte-fin" id="fin">
  <div class="carte-fin-boite">
    <h2 data-anime="mots">${c.t('honoraires.fin.titre')}</h2>
    <p>${c.t('honoraires.fin.texte')}</p>
    <p>${c.lien('contact', { params: 'sujet=vente', classe: 'bouton', texte: c.t('honoraires.fin.action') })}</p>
  </div>
</section>
`;
