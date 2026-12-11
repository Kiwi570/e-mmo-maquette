/* Services : ouverture « grand titre puis bandeau » (trousseau sur la pierre bleue), puis les métiers. */
import { html, brut } from '../../outils/gabarit.mjs';
import { picto } from '../gabarits/pictos.mjs';

export const page = { cle: 'services', fichier: 'services', imagePartage: 'grok/cles-1280.webp' };

const serrure = brut(`<svg class="serrure-svg" viewBox="0 0 120 120" aria-hidden="true"><rect x="22" y="10" width="76" height="100" rx="10" class="serrure-plaque"/><circle cx="60" cy="52" r="9" class="serrure-trou"/><path d="M55 58 h10 l4 24 h-18 z" class="serrure-trou"/><g class="serrure-cle"><circle cx="60" cy="52" r="15" class="serrure-anneau"/><rect x="57" y="62" width="6" height="40" rx="2" class="serrure-tige"/><rect x="63" y="88" width="9" height="5" class="serrure-tige"/><rect x="63" y="96" width="6" height="5" class="serrure-tige"/></g></svg>`);

export default (c) => html`
<section class="page-ouv ouv-services ecran" id="debut">
  <div class="ps-tete">
    <div>
      <p class="surtitre page-anime">${c.t('services.surtitre')}</p>
      <h1 class="page-titre"><span class="page-ligne"><span>${c.t('services.titre1')}</span></span><span class="page-ligne"><span><em>${c.t('services.titre2')}</em></span></span></h1>
    </div>
    <div class="ps-cote">
      <p class="page-anime masque-ecran-bas">${c.t('services.texte')}</p>
      <p class="page-anime ouv-info" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('services.info')}</p>
      <p class="page-anime">${c.lien('contact', { params: 'sujet=estimation', classe: 'bouton', texte: c.t('services.action'), attrs: 'data-action-principale' })}</p>
    </div>
  </div>
  <nav class="ps-onglets page-anime" aria-label="${c.s('services.onglets')}">
    <a href="#vendre">${c.t('services.oVendre')}</a><a href="#louer">${c.t('services.oLouer')}</a><a href="#gerer">${c.t('services.oGerer')}</a><a href="#investir">${c.t('services.oInvestir')}</a>
  </nav>
  ${c.media({ nom: 'grok/cles', alt: c.s('services.alt'), cadrage: '72% 50%', cadrageMobile: '72% 50%', priorite: true, classe: 'ps-bandeau', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="sv-vendre" id="vendre">
  <div class="sv-texte">
    <p class="surtitre">${c.t('services.vendre.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('services.vendre.titre')}</h2>
    <p data-anime>${c.t('services.vendre.texte')}</p>
    <ul class="liste-traits" data-anime="cascade">
      <li>${c.t('services.vendre.l1')}</li><li>${c.t('services.vendre.l2')}</li><li>${c.t('services.vendre.l3')}</li><li>${c.t('services.vendre.l4')}</li>
    </ul>
    <p class="prix-ligne"><span class="grand-prix" data-prix>${c.t('services.vendre.prix')}</span><span class="petit">${c.t('services.vendre.prixNote')}</span></p>
  </div>
  <div class="sv-vendre-visuels">
    ${c.media({ nom: 'grok/main-cles', alt: c.s('services.vendre.alt'), classe: 'sv-media-large', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
    <div class="sv-estimer" id="estimer">
      ${c.media({ nom: 'grok/metre', alt: c.s('services.vendre.metreAlt'), classe: 'sv-media-petit', sizes: '(max-width: 760px) 40vw, 18vw' })}
      <div>
        <h3>${c.t('services.vendre.estimerTitre')}</h3>
        <p>${c.t('services.vendre.estimerTexte')}</p>
        <p class="grand-prix grand-prix--petit" data-prix>${c.t('services.vendre.estimerPrix')}</p>
        <span class="metre" data-effet="metre" aria-hidden="true">${brut(Array.from({ length: 8 }, (_, i) => `<i style="--i:${i}"></i>`).join(''))}</span>
        <p>${c.lien('contact', { params: 'sujet=estimation', classe: 'lien-fleche', texte: c.t('services.vendre.estimerLien') })}</p>
      </div>
    </div>
  </div>
</section>

<section class="sv-louer fond-pierre" id="louer">
  ${c.media({ nom: 'grok/cartons', alt: c.s('services.louer.alt'), classe: 'sv-louer-media', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-fx="parallaxe"' })}
  <div class="sv-texte">
    <p class="surtitre">${c.t('services.louer.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('services.louer.titre')}</h2>
    <p data-anime>${c.t('services.louer.texte')}</p>
    <p class="puces" data-anime="cascade"><span>${c.t('services.louer.t1')}</span><span>${c.t('services.louer.t2')}</span><span>${c.t('services.louer.t3')}</span></p>
    <div class="sv-louer-prix">
      <div class="serrure" data-effet="cle-tourne">${serrure}</div>
      <div><p class="petit">${c.t('services.louer.prixLibelle')}</p><p class="grand-prix grand-prix--moyen" data-prix>${c.t('services.louer.prix')}</p><p class="petit">${c.t('services.louer.prixNote')}</p></div>
      <div><p class="petit">${c.t('services.louer.bailLibelle')}</p><p class="grand-prix grand-prix--moyen" data-prix>${c.t('services.louer.bail')}</p></div>
    </div>
    <p>${c.lien('honoraires', { ancre: 'calcul', classe: 'lien-fleche', texte: c.t('services.louer.lien') })}</p>
  </div>
</section>

<section class="sv-gerer fond-marine" id="gerer">
  <div class="sv-gerer-tete">
    <p class="surtitre">${c.t('services.gerer.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('services.gerer.titre')}</h2>
    <p data-anime>${c.t('services.gerer.texte')}</p>
  </div>
  <ol class="missions" data-anime="cascade" data-visuel>
    ${[['coordination', 1], ['travaux', 2], ['controle', 3], ['occupants', 4]].map(([ic, i]) => html`<li class="mission"><span class="mission-tete" aria-hidden="true">${picto(ic, 'picto mission-picto')}<span class="mission-n">0${i}</span></span><h3>${c.t(`services.gerer.m${i}`)}</h3><p>${c.t(`services.gerer.m${i}t`)}</p></li>`)}
  </ol>
</section>

<section class="sv-investir" id="investir">
  <div class="sv-texte">
    <p class="surtitre">${c.t('services.investir.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('services.investir.titre')}</h2>
    <p data-anime>${c.t('services.investir.texte')}</p>
    <p>${c.lien('conseils', { classe: 'lien-fleche', texte: c.t('services.investir.lien') })}</p>
  </div>
  <ul class="pistes" data-anime="cascade" data-visuel>
    ${[1, 2, 3, 4, 5, 6].map((i) => html`<li>${c.t(`services.investir.p${i}`)}</li>`)}
  </ul>
</section>

<section class="bande-fin fond-pierre" id="fin">
  <div>
    <h2 data-anime="mots">${c.t('services.fin.titre')}</h2>
    <p>${c.t('services.fin.texte')}</p>
  </div>
  <p class="bande-fin-actions">
    <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    ${c.lien('contact', { classe: 'bouton', texte: c.t('services.fin.action') })}
  </p>
</section>
`;
