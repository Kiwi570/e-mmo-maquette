/* Accueil E-mmo : ouverture (clé dans la porte), la maison (moment), étapes de la vente, bailleurs, confiance IPI,
   biens sur Immoweb, conseils, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { facade, boutons } from '../gabarits/maison.mjs';
import { picto } from '../gabarits/pictos.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/ouverture-1280.webp' };

const cle = (c) => brut(`<svg class="cle-svg" viewBox="0 0 64 28" aria-hidden="true"><circle cx="13" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="4"/><path d="M23 14 H60 M50 14 v8 M42 14 v6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`);

export default (c) => {
  const F = c.donnees.maison.fenetres;
  const E = c.donnees.etapes;
  const A = ['acheter', 'reglementation', 'louer'].map((r) => c.donnees.articles.articles.find((a) => a.rubrique === r));
  const k = c.site.contact;
  return html`
<section class="ouv ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-anime masque-ecran-bas">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre"><span class="ouv-ligne"><span>${c.t('accueil.hero.titre1')}</span></span><span class="ouv-ligne"><span>${c.t('accueil.hero.titre2')}</span></span><span class="ouv-ligne"><span><em>${c.t('accueil.hero.titre3')}</em></span></span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <div class="ouv-actions ouv-anime">
      ${c.lien('contact', { params: 'sujet=estimation', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour masque-telephone" href="${k.immoweb}" target="_blank" rel="noopener">${c.t('commun.voirBiens')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
    </div>
    <p class="ouv-info ouv-anime" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('accueil.hero.info')}</p>
  </div>
  ${c.media({ nom: 'grok/ouverture', alt: c.s('accueil.hero.alt'), cadrage: '38% 55%', cadrageMobile: '35% 55%', priorite: true, classe: 'ouv-media', sizes: '(max-width: 760px) 100vw, 48vw', attrs: 'data-iris-centre data-effet="lumiere-cle"' })}
</section>

<section class="maison" id="maison" data-moment data-scene data-entete-cache data-masque-barre aria-labelledby="maison-titre">
  <div class="maison-cadre" data-collant>
  <div class="maison-tete">
    <p class="surtitre masque-ecran-bas">${c.t('accueil.maison.surtitre')}</p>
    <h2 id="maison-titre" data-anime="lignes">${c.t('accueil.maison.titre')}</h2>
    <p class="maison-texte masque-ecran-bas">${c.t('accueil.maison.texte')}</p>
    <p class="maison-aide"><span class="aide-souris">${c.t('accueil.maison.aideSouris')}</span><span class="aide-toucher">${c.t('accueil.maison.aideToucher')}</span></p>
    <p class="maison-progres" aria-hidden="true"><span class="maison-progres-barre"></span><span class="maison-progres-n"><span data-etape-n>1</span>&nbsp;/&nbsp;${F.length}</span></p>
  </div>
  <div class="maison-dessin" data-effet="fenetres" data-allumees="vendre" role="group" aria-label="${c.s('accueil.maison.region')}">
    ${facade({ vendre: c.s('accueil.maison.affiche'), louer: c.s('accueil.maison.afficheLouer') })}
    ${boutons(F, 'vendre').map(({ f, st, actif }) => html`<button type="button" class="maison-bouton maison-bouton--${f.id}" data-fenetre="${f.id}" aria-controls="fiche-${f.id}" aria-pressed="${actif ? 'true' : 'false'}" style="${st}"><span class="visuellement-cache">${f.titre} · ${f.etage}</span></button>`)}
  </div>
  <div class="maison-fiches" aria-live="polite">
    ${F.map((f) => html`<article class="fiche${f.id === 'vendre' ? ' actif' : ''}" id="fiche-${f.id}" data-fiche="${f.id}">
      <p class="fiche-etage">${f.etage}</p>
      <h3>${f.titre}</h3>
      <p class="fiche-texte">${f.texte}</p>
      <p class="fiche-prix" data-prix>${f.prix}</p>
      <p class="fiche-note">${f.prixNote}</p>
      <p class="fiche-lien">${c.lien(f.page, { ancre: f.ancre || '', params: f.params || '', classe: 'bouton bouton--clair', texte: f.lien })}</p>
    </article>`)}
  </div>
  </div>
</section>

<section class="etapes" id="etapes">
  <div class="etapes-tete">
    <p class="surtitre">${c.t('accueil.etapes.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.etapes.titre')}</h2>
    <p data-anime>${c.t('accueil.etapes.texte')}</p>
    <p data-anime>${c.lien('services', { ancre: 'vendre', classe: 'lien-fleche', texte: c.t('accueil.etapes.lien') })}</p>
  </div>
  <div class="etapes-rail" data-visuel>
    <span class="etapes-trait" aria-hidden="true"><span class="etapes-trait-plein"></span></span>
    <span class="etapes-cle" aria-hidden="true" data-effet="cle-qui-avance">${cle(c)}</span>
    <ol class="etapes-liste">
      ${E.vente.map((e) => html`<li class="etape"><span class="etape-n" aria-hidden="true">${e.n}</span><div><h3>${e.titre}</h3><p>${e.texte}</p></div></li>`)}
    </ol>
  </div>
</section>

<section class="bailleurs fond-pierre" id="bailleurs">
  ${c.media({ nom: 'grok/boite-outils', alt: c.s('accueil.bailleurs.alt'), cadrage: '50% 60%', classe: 'bailleurs-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
  <div class="bailleurs-texte">
    <p class="surtitre">${c.t('accueil.bailleurs.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.bailleurs.titre')}</h2>
    <p data-anime>${c.t('accueil.bailleurs.texte')}</p>
    <div class="bailleurs-prix">
      <p class="petit">${c.t('accueil.bailleurs.prixLibelle')}</p>
      <p class="grand-prix" data-prix>${c.t('accueil.bailleurs.prix')}</p>
      <p class="petit">${c.t('accueil.bailleurs.prixNote')}</p>
    </div>
    <p class="bailleurs-liste-titre">${c.t('accueil.bailleurs.listeTitre')}</p>
    <ul class="coches" data-effet="coches">
      ${E.conciergerie.map((m, i) => html`<li style="--i:${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 L10 18 L20 6"/></svg>${m}</li>`)}
    </ul>
    <p>${c.lien('services', { ancre: 'gerer', classe: 'lien-fleche', texte: c.t('accueil.bailleurs.lien') })}</p>
  </div>
</section>

<section class="confiance" id="confiance">
  <div class="confiance-tete">
    <p class="surtitre">${c.t('accueil.confiance.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.confiance.titre')}</h2>
    <p data-anime>${c.t('accueil.confiance.texte')}</p>
  </div>
  <div class="cachet" data-effet="cachet-ipi" aria-hidden="true">
    <svg viewBox="0 0 200 200"><defs><path id="cachet-cercle" d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0"/></defs>
      <circle cx="100" cy="100" r="92" class="cachet-bord"/><circle cx="100" cy="100" r="56" class="cachet-bord cachet-fin"/>
      <text class="cachet-texte"><textPath href="#cachet-cercle">AGENT IMMOBILIER AGRÉÉ · IPI · BELGIQUE ·</textPath></text>
      <path class="cachet-maison" d="M78 104 L100 84 L122 104 M85 98 V122 H115 V98"/>
    </svg>
  </div>
  <dl class="confiance-chiffres">
    <div><dt>${c.t('accueil.confiance.ipiLibelle')}</dt><dd>${c.t('accueil.confiance.ipi')}</dd></div>
    <div><dt>${c.t('accueil.confiance.axaLibelle')}</dt><dd>${c.t('accueil.confiance.axa')}</dd></div>
    <div><dt>${c.t('accueil.confiance.codeLibelle')}</dt><dd>${c.t('accueil.confiance.code')}</dd></div>
  </dl>
</section>

<section class="biens fond-marine" id="biens">
  <div class="biens-texte">
    <p class="surtitre">${c.t('accueil.biens.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.biens.titre')}</h2>
    <p data-anime>${c.t('accueil.biens.texte')}</p>
    <p class="biens-actions">
      <a class="bouton" href="${k.immoweb}" target="_blank" rel="noopener">${c.t('accueil.biens.immoweb')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
      <a class="bouton bouton--contour" href="${k.instagram}" target="_blank" rel="noopener">${c.t('accueil.biens.instagram')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
    </p>
  </div>
  <div class="affiches" data-effet="affiches" data-visuel aria-hidden="true">
    <div class="affiche affiche--1"><span class="affiche-titre">${c.t('accueil.biens.affiche1')}</span><span class="affiche-marque">E-MMO</span><span class="affiche-tel">0486 13 92 59</span></div>
    <div class="affiche affiche--2"><span class="affiche-titre">${c.t('accueil.biens.affiche2')}</span><span class="affiche-marque">E-MMO</span><span class="affiche-tel">0486 13 92 59</span></div>
  </div>
</section>

<section class="conseils-accueil" id="conseils">
  <div class="conseils-tete">
    <p class="surtitre">${c.t('accueil.conseils.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.conseils.titre')}</h2>
    <p>${c.lien('conseils', { classe: 'lien-fleche', texte: c.t('accueil.conseils.lien') })}</p>
  </div>
  <ul class="cartes-articles" data-anime="cascade">
    ${A.map((a) => html`<li class="carte-article">
      <div class="tuile tuile--${a.rubrique}" data-visuel>${picto(a.picto)}<span class="tuile-rubrique">${c.donnees.articles.rubriques.find((r) => r.id === a.rubrique).nom}</span></div>
      <p class="carte-article-meta"><span>${a.dateTexte}</span> · <span>Angelique Liakos</span></p>
      <h3>${a.titre}</h3>
      <p>${a.resume}</p>
    </li>`)}
  </ul>
</section>

<section class="fin fond-pierre" id="contact-rapide">
  <svg class="fin-maison" viewBox="0 0 40 40" aria-hidden="true" data-fx="trace" data-effet="maison-trace"><path d="M4 19 L20 5 L36 19"/><path d="M10 14 V35 H30 V14"/><path d="M17 35 V26 H23 V35"/></svg>
  <div class="fin-texte">
    <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions">
      ${c.lien('contact', { params: 'sujet=estimation', classe: 'bouton', texte: c.t('accueil.fin.action') })}
      <a class="bouton bouton--contour" href="${k.whatsapp}" target="_blank" rel="noopener">${c.t('accueil.fin.whatsapp')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>
    </p>
    <p class="fin-coord"><a href="tel:${k.telephoneLien}">${k.telephone}</a><span aria-hidden="true"> · </span><a href="mailto:${k.email}">${k.email}</a></p>
  </div>
</section>
`;
};
