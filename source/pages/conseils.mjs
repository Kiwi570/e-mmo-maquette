/* Conseils : ouverture magazine (la Une), puis les articles par sujet (filtres gardés dans l'adresse). */
import { html } from '../../outils/gabarit.mjs';
import { picto } from '../gabarits/pictos.mjs';

export const page = { cle: 'conseils', fichier: 'conseils', imagePartage: 'grok/journaux-1280.webp' };

export default (c) => {
  const D = c.donnees.articles;
  const une = D.articles[0];
  return html`
<section class="page-ouv ouv-conseils ecran" id="debut">
  <div class="pc-tete">
    <p class="surtitre page-anime">${c.t('conseils.surtitre')}</p>
    <h1 class="page-titre"><span class="page-ligne"><span>${c.t('conseils.titre1')}</span></span><span class="page-ligne"><span>${c.t('conseils.titre2')}</span></span></h1>
    <p class="page-anime masque-ecran-bas">${c.t('conseils.texte')}</p>
    <p class="page-anime petit" data-info-cle>${c.t('conseils.info')}</p>
    <p class="page-anime"><a class="bouton" href="#article-${une.id}" data-action-principale>${c.t('conseils.action')}</a></p>
  </div>
  ${c.media({ nom: 'grok/journaux', alt: c.s('conseils.alt'), cadrage: '70% 55%', cadrageMobile: '72% 55%', priorite: true, classe: 'une-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  <article class="une page-anime">
    <div class="une-texte">
      <p class="une-etiquette">${c.t('conseils.une')} · ${une.dateTexte}</p>
      <h2 class="une-titre"><span data-effet="une">${une.titre}</span></h2>
      <p>${une.resume}</p>
      <p><a class="lien-fleche" href="#articles">${c.t('conseils.liste.surtitre')}</a></p>
    </div>
  </article>
</section>

<section class="articles" id="articles">
  <div class="articles-tete">
    <p class="surtitre">${c.t('conseils.liste.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('conseils.liste.titre')}</h2>
    <div class="filtres" role="group" aria-label="${c.s('conseils.liste.filtres')}">
      ${D.rubriques.map((r) => html`<button type="button" class="filtre" data-rubrique="${r.id}" aria-pressed="${r.id === 'tout' ? 'true' : 'false'}">${r.nom} <span class="filtre-n">${r.id === 'tout' ? D.articles.length : D.articles.filter((a) => a.rubrique === r.id).length}</span></button>`)}
    </div>
  </div>
  <ul class="liste-articles" data-anime="cascade">
    ${D.articles.map((a) => html`<li class="article" id="article-${a.id}" data-rubrique-article="${a.rubrique}">
      <div class="tuile tuile--${a.rubrique} article-tuile" data-visuel>${picto(a.picto)}</div>
      <div>
        <p class="carte-article-meta"><span>${a.dateTexte}</span> · <span>${D.rubriques.find((r) => r.id === a.rubrique).nom}</span></p>
        <h3>${a.titre}</h3>
        <p>${a.resume}</p>
        <p class="article-autrice">Angelique Liakos</p>
      </div>
    </li>`)}
  </ul>
  <p class="articles-vide" hidden>${c.t('conseils.liste.vide')}</p>
</section>

<section class="question fond-pierre" id="question">
  <h2 data-anime="lignes">${c.t('conseils.question.titre')}</h2>
  <p data-anime>${c.t('conseils.question.texte')}</p>
  <p class="question-actions">
    ${c.lien('contact', { params: 'sujet=question', classe: 'bouton', texte: c.t('conseils.question.action') })}
    <a class="bouton bouton--contour" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">WhatsApp<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
  </p>
</section>
`;
};
