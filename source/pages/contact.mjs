/* Contact : ouverture scindée (plan schématique dessiné, point qui pulse), formulaire simulé, coordonnées, agrément. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact' };

const plan = (c) => brut(`<svg class="plan-svg" data-audit-ignorer viewBox="0 0 520 440" aria-hidden="true" focusable="false">
  <g class="plan-ilots">
    <path d="M20 20 H210 V150 H20 Z"/><path d="M240 20 H500 V120 H240 Z"/><path d="M20 180 H160 V300 H20 Z"/>
    <path d="M340 150 H500 V270 H340 Z"/><path d="M20 330 H230 V420 H20 Z"/><path d="M260 330 H500 V420 H260 Z"/>
  </g>
  <rect class="plan-place" x="190" y="170" width="130" height="130" rx="6"/>
  <path class="plan-rue plan-rue--principale" data-fx-trait d="M0 165 H520"/>
  <path class="plan-rue" data-fx-trait d="M225 0 V440"/>
  <path class="plan-rue" data-fx-trait d="M330 120 L520 140"/>
  <path class="plan-rue" data-fx-trait d="M0 315 H520"/>
  <text class="plan-texte" x="500" y="156" text-anchor="end">${c.s('contact.carteRue')}</text>
  <text class="plan-texte plan-texte--place" x="255" y="240" text-anchor="middle">${c.s('contact.cartePlace')}</text>
  <g class="plan-point"><circle class="plan-onde" cx="120" cy="165" r="14"/><circle class="plan-onde plan-onde--2" cx="120" cy="165" r="14"/><circle class="plan-coeur" cx="120" cy="165" r="9"/></g>
  <g class="plan-etiquette"><rect x="62" y="186" width="122" height="30" rx="15"/><text x="123" y="206" text-anchor="middle">${c.s('contact.carteAgence')}</text></g>
</svg>`);

export default (c) => {
  const k = c.site.contact;
  return html`
<section class="page-ouv ouv-contact ecran" id="debut">
  <div class="pk-texte">
    <p class="surtitre page-anime masque-ecran-tres-bas">${c.t('contact.surtitre')}</p>
    <h1 class="page-titre"><span class="page-ligne"><span>${c.t('contact.titre1')}</span></span><span class="page-ligne"><span><em>${c.t('contact.titre2')}</em></span></span></h1>
    <p class="page-anime masque-ecran-tres-bas">${c.t('contact.texte')}</p>
    <p class="page-anime pk-info" data-info-cle><a href="tel:${k.telephoneLien}">${k.telephone}</a><span aria-hidden="true"> · </span><a href="mailto:${k.email}">${k.email}</a></p>
    <p class="page-anime"><a class="bouton" href="#formulaire" data-action-principale>${c.t('contact.action')}</a></p>
  </div>
  <figure class="plan page-anime" data-iris-centre data-effet="onde-carte" data-visuel role="img" aria-label="${c.s('contact.carteAlt')}">${plan(c)}</figure>
</section>

<section class="formulaire-section" id="formulaire">
  <div class="fs-tete">
    <h2 data-anime="lignes">${c.t('contact.form.titre')}</h2>
    <p data-anime>${c.t('contact.form.texte')}</p>
    <dl class="coordonnees" data-anime="cascade">
      <div><dt>${c.t('contact.coord.tel')}</dt><dd><a href="tel:${k.telephoneLien}">${k.telephone}</a></dd></div>
      <div><dt>${c.t('contact.coord.whatsapp')}</dt><dd><a href="${k.whatsapp}" target="_blank" rel="noopener">${k.telephone}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></dd></div>
      <div><dt>${c.t('contact.coord.email')}</dt><dd><a href="mailto:${k.email}">${k.email}</a></dd></div>
      <div><dt>${c.t('contact.coord.adresse')}</dt><dd>${k.adresse}</dd></div>
      <div><dt>${c.t('contact.coord.instagram')}</dt><dd><a href="${k.instagram}" target="_blank" rel="noopener">@emmo_real_estate<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></dd></div>
      <div><dt>${c.t('contact.coord.immoweb')}</dt><dd><a href="${k.immoweb}" target="_blank" rel="noopener">Immoweb<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></dd></div>
    </dl>
  </div>
  <form data-formulaire class="formulaire" action="#" novalidate>
    <div class="champs-2">
      <div class="champ"><label for="f-nom">${c.t('contact.form.nom')} *</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
      <div class="champ"><label for="f-prenom">${c.t('contact.form.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name"></div>
    </div>
    <div class="champs-2">
      <div class="champ"><label for="f-email">${c.t('contact.form.email')} *</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="f-tel">${c.t('contact.form.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
    </div>
    <div class="champ"><label for="f-sujet">${c.t('contact.form.sujet')}</label>
      <select id="f-sujet" name="sujet">
        <option value="estimation">${c.t('contact.form.sEstimation')}</option>
        <option value="vente">${c.t('contact.form.sVente')}</option>
        <option value="location">${c.t('contact.form.sLocation')}</option>
        <option value="gestion">${c.t('contact.form.sGestion')}</option>
        <option value="conciergerie">${c.t('contact.form.sConciergerie')}</option>
        <option value="question" selected>${c.t('contact.form.sQuestion')}</option>
      </select></div>
    <div class="champ"><label for="f-adresse">${c.t('contact.form.adresseBien')}</label><input id="f-adresse" name="adresse" autocomplete="street-address"></div>
    <div class="champ"><label for="f-message">${c.t('contact.form.message')} *</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
    <p class="mention-donnees">${c.tb('contact.form.donnees')}</p>
    <button type="submit" class="bouton">${c.t('contact.form.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>

<section class="agrement fond-marine" id="agrement">
  <svg class="agrement-maison" viewBox="0 0 40 40" aria-hidden="true" data-fx="trace"><path d="M4 19 L20 5 L36 19"/><path d="M10 14 V35 H30 V14"/><path d="M17 35 V26 H23 V35"/></svg>
  <div>
    <h2 data-anime="mots">${c.t('contact.ipi.titre')}</h2>
    <p data-anime>${c.t('contact.ipi.texte')}</p>
  </div>
</section>
`;
};
