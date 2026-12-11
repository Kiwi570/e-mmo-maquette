/* Effets propres à E-mmo. Le socle gère ouverture, voile, en-tête, menu, boucles, mesures et bibliothèque d'effets.
   Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, versObjet } from './socle/index.js?v=3';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Le moment : la maison qui s'allume au défilement ---------- */
/* Scène collante (section haute, cadre sticky) : chaque palier du défilement allume la fenêtre suivante et présente
   son métier. Un clic sur une fenêtre l'allume et montre sa fiche, sans casser la suite du défilement. */
function maison() {
  const dessin = $('[data-effet="fenetres"]');
  if (!dessin) return;
  const section = dessin.closest('section');
  const boutons = $$('[data-fenetre]', dessin);
  const fiches = new Map($$('[data-fiche]', section).map((f) => [f.dataset.fiche, f]));
  const ORDRE = boutons.map((b) => b.dataset.fenetre).sort((a, b) => ['vendre', 'estimer', 'louer', 'gerer', 'conciergerie', 'conseils', 'porte'].indexOf(a) - ['vendre', 'estimer', 'louer', 'gerer', 'conciergerie', 'conseils', 'porte'].indexOf(b));
  const manuelles = new Set();
  const compteur = $('[data-etape-n]', section), progres = $('.maison-progres', section);
  let palier = 0;

  function montrer(id) {
    dessin.dataset.active = id;
    boutons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.fenetre === id ? 'true' : 'false'));
    fiches.forEach((f, k) => f.classList.toggle('actif', k === id));
    if (compteur) compteur.textContent = String(ORDRE.indexOf(id) + 1);
  }
  function allumer(i) {
    const s = new Set([...ORDRE.slice(0, i + 1), ...manuelles]);
    dessin.dataset.allumees = [...s].join(' ');
  }
  function aller(i) { palier = i; allumer(i); montrer(ORDRE[i]); }
  boutons.forEach((b) => b.addEventListener('click', () => {
    manuelles.add(b.dataset.fenetre);
    allumer(palier);
    montrer(b.dataset.fenetre);
  }));
  aller(0);

  if (window.ScrollTrigger) {
    const lire = (st) => {
      const p = st.progress;
      if (progres) progres.style.setProperty('--p', p.toFixed(4));
      /* Zone morte de 3 % au début, puis un palier par fenêtre. */
      const i = Math.max(0, Math.min(ORDRE.length - 1, Math.floor(((p - 0.03) / 0.94) * ORDRE.length)));
      if (i !== palier) aller(i);
    };
    window.ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true, onUpdate: lire, onRefresh: lire });
  }

  /* Étoiles qui scintillent, réverbère qui grésille : seulement à l'écran. */
  const etoiles = $$('.m-etoile', dessin), halo = $('.m-halo', dessin);
  boucle(dessin, (dt, t) => {
    etoiles.forEach((s, i) => s.style.setProperty('--scint', (0.5 + 0.5 * Math.sin(t * (1.3 + i * 0.37) + i)).toFixed(3)));
    if (halo) halo.style.setProperty('--halo', (0.5 + 0.5 * Math.sin(t * 2.1) * Math.sin(t * 5.3)).toFixed(3));
  });
}

/* ---------- Ouverture : la clé qui respire ---------- */
function lumiereCle() {
  const fig = $('[data-effet="lumiere-cle"]');
  if (!fig) return;
  const img = $('img', fig);
  boucle(fig, (dt, t) => {
    const s = 1.05 + 0.04 * Math.sin(t * 0.7);
    img.style.transform = `scale(${s.toFixed(4)}) translateX(${(Math.sin(t * 0.5) * 1.2).toFixed(3)}%)`;
    fig.style.setProperty('--lueur', (0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.6))).toFixed(3));
    fig.style.setProperty('--lx', `${(16 + 6 * Math.sin(t * 0.8)).toFixed(2)}%`);
  });
}

/* ---------- Étapes : la clé avance sur le trait ---------- */
function cleQuiAvance() {
  const cle = $('[data-effet="cle-qui-avance"]');
  if (!cle || !gsap || !window.ScrollTrigger) return;
  const rail = cle.closest('.etapes-rail'), trait = $('.etapes-trait-plein', rail), section = rail.closest('section');
  const etapes = $$('.etape', rail);
  let course = 0, hauts = [], active = -1;
  const mesurer = () => { course = Math.max(0, rail.offsetHeight - cle.offsetHeight); hauts = etapes.map((li) => li.offsetTop); };
  mesurer();
  window.ScrollTrigger.create({
    trigger: section, start: 'top 60%', end: 'bottom 70%', scrub: 0.6, invalidateOnRefresh: true,
    onRefresh: mesurer,
    onUpdate: (st) => {
      const p = st.progress;
      cle.style.setProperty('--cle-y', `${(p * course).toFixed(1)}px`);
      cle.style.setProperty('--cle-r', `${(p * 360).toFixed(1)}deg`);
      trait.style.setProperty('--avance', p.toFixed(4));
      const y = p * course + cle.offsetHeight / 2;
      let i = -1; hauts.forEach((h, k) => { if (h <= y + 8) i = k; });
      if (p <= 0.001) i = -1;
      if (i !== active) { active = i; etapes.forEach((li, k) => li.classList.toggle('actif', k === i)); }
    },
  });
}

/* ---------- Une fois à l'entrée : coches, cachet, affiches ---------- */
function unefois(section, fn) {
  if (!section || !window.ScrollTrigger) return;
  let fait = false;
  window.ScrollTrigger.create({ trigger: section, start: 'top 70%', onEnter: () => { if (!fait) { fait = true; fn(); } } });
}
function coches() {
  const ul = $('[data-effet="coches"]');
  if (!ul || !gsap) return;
  const lis = $$('li', ul);
  gsap.set(lis, { '--trace': 30 });
  unefois(ul.closest('section'), () => gsap.fromTo(lis, { '--trace': 30 }, { '--trace': 0, duration: 0.5, stagger: 0.28, ease: 'power2.out', delay: 0.2 }));
}
function cachet() {
  const c = $('[data-effet="cachet-ipi"]');
  if (!c || !gsap) return;
  const svg = $('svg', c);
  gsap.set(svg, { scale: 1.6, rotation: -18, opacity: 0, transformOrigin: '50% 50%' });
  unefois(c.closest('section'), () => {
    gsap.timeline()
      .fromTo(svg, { scale: 1.6, rotation: -18, opacity: 0 }, { scale: 1, rotation: -6, opacity: 1, duration: 0.45, ease: 'power3.in', transformOrigin: '50% 50%' })
      .fromTo(svg, { scale: 1 }, { scale: 1.04, duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.out' });
  });
}
function affiches() {
  const z = $('[data-effet="affiches"]');
  if (!z || !gsap) return;
  const a = $$('.affiche', z);
  gsap.set(a, { '--ty': -60, '--r': -14, opacity: 0 });
  unefois(z.closest('section'), () => {
    gsap.fromTo(a[0], { '--ty': -60, '--r': -14, opacity: 0 }, { '--ty': 0, '--r': -4, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' });
    gsap.fromTo(a[1], { '--ty': -60, '--r': 16, opacity: 0 }, { '--ty': 0, '--r': 3, opacity: 1, duration: 0.7, ease: 'back.out(1.6)', delay: 0.25 });
  });
}

/* ---------- Pages intérieures ---------- */
function metre() {
  const m = $('[data-effet="metre"]');
  if (!m || !gsap) return;
  const seg = $$('i', m);
  gsap.set(seg, { '--deplie': 0 });
  unefois(m.closest('section'), () => gsap.fromTo(seg, { '--deplie': 0 }, { '--deplie': 1, duration: 0.25, stagger: 0.09, ease: 'power2.out', delay: 0.3 }));
}
function cleTourne() {
  const s = $('[data-effet="cle-tourne"]');
  if (!s || !gsap) return;
  const cle = $('.serrure-cle', s);
  gsap.set(cle, { '--tour': '0deg' });
  unefois(s.closest('section'), () => gsap.fromTo(cle, { '--tour': '0deg' }, { '--tour': '-90deg', duration: 0.9, ease: 'back.out(2)', delay: 0.4 }));
}
function ticket() {
  const t = $('[data-effet="ticket"]');
  if (!t || !gsap) return;
  gsap.set(t, { '--imprime': '0%' });
  unefois(t.closest('section'), () => gsap.fromTo(t, { '--imprime': '0%' }, { '--imprime': '100%', duration: 1.6, ease: 'steps(14)' }));
}
function tampon() {
  const t = $('[data-effet="tampon-offert"]');
  if (!t || !gsap) return;
  gsap.set(t, { scale: 1.5, rotation: 14, opacity: 0, transformOrigin: '50% 50%' });
  unefois(t.closest('section'), () => gsap.timeline()
    .fromTo(t, { scale: 1.5, rotation: 14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.4, ease: 'power3.in', transformOrigin: '50% 50%' })
    .fromTo(t, { scale: 1 }, { scale: 1.05, duration: 0.1, yoyo: true, repeat: 1 }));
}
function calcul() {
  const zone = $('[data-effet="calcul"]');
  if (!zone) return;
  const champ = $('#loyer'), curseur = $('#loyer-curseur');
  const fmt = new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR' });
  const sorties = { htva: $('[data-calcul="htva"]', zone), tva: $('[data-calcul="tva"]', zone), tvac: $('[data-calcul="tvac"]', zone) };
  const etat = { v: Number(champ.value) || 0 };
  const ecrire = () => { const h = etat.v; sorties.htva.textContent = fmt.format(h); sorties.tva.textContent = fmt.format(h * 0.21); sorties.tvac.textContent = fmt.format(h * 1.21); };
  const vers = (v) => {
    v = Math.max(0, Math.min(10000, Number(v) || 0));
    if (gsap) gsap.to(etat, { v, duration: 0.45, ease: 'power2.out', onUpdate: ecrire }); else { etat.v = v; ecrire(); }
    if (gsap) gsap.fromTo($('.calcul-barre', zone), { scaleY: 1.6 }, { scaleY: 1, duration: 0.4, ease: 'power2.out' });
  };
  champ.addEventListener('input', () => { curseur.value = champ.value; vers(champ.value); });
  curseur.addEventListener('input', () => { champ.value = curseur.value; vers(curseur.value); });
  ecrire();
  /* À l'entrée : le total se compte depuis zéro, une fois. */
  if (gsap) { const fin = etat.v; etat.v = 0; ecrire(); unefois(zone.closest('section'), () => vers(fin)); }
}
function ondeCarte() {
  const f = $('[data-effet="onde-carte"]');
  if (!f) return;
  const ondes = $$('.plan-onde', f);
  boucle(f, (dt, t) => ondes.forEach((o, i) => {
    const p = ((t * 0.55) + i * 0.5) % 1;
    o.style.setProperty('--s', (1 + p * 3.2).toFixed(3));
    o.style.setProperty('--o', (0.9 * (1 - p)).toFixed(3));
  }));
}
function crochet() {
  const f = $('[data-effet="crochet"]');
  if (!f) return;
  const img = $('img', f);
  boucle(f, (dt, t) => { img.style.transform = `scale(${(1.04 + 0.02 * Math.sin(t * 0.5)).toFixed(4)}) translateX(${(Math.sin(t * 0.35) * 0.8).toFixed(3)}%)`; });
}
function une() {
  const u = $('[data-effet="une"]');
  if (!u || !gsap) return;
  gsap.fromTo(u, { '--trait': 0 }, { '--trait': 1, duration: 1.1, ease: 'power2.inOut', delay: 2.2 });
}
function filtres() {
  const boutons = $$('button[data-rubrique]');
  if (!boutons.length) return;
  const cartes = $$('[data-rubrique-article]'), vide = $('.articles-vide');
  const appliquer = (id, ecrireAdresse) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.rubrique === id ? 'true' : 'false'));
    let n = 0;
    cartes.forEach((c) => { const ok = id === 'tout' || c.dataset.rubriqueArticle === id; c.hidden = !ok; if (ok) n++; });
    if (vide) vide.hidden = n > 0;
    if (gsap) gsap.fromTo(cartes.filter((c) => !c.hidden), { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.04, clearProps: 'opacity' });
    if (ecrireAdresse) { const u = new URL(location.href); if (id === 'tout') u.searchParams.delete('rubrique'); else u.searchParams.set('rubrique', id); history.replaceState(history.state, '', u); }
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.rubrique, true)));
  const depart = new URL(location.href).searchParams.get('rubrique');
  if (depart && boutons.some((b) => b.dataset.rubrique === depart)) appliquer(depart, false);
}
const effetsPages = [metre, cleTourne, ticket, tampon, calcul, ondeCarte, crochet, une, filtres];

demarrer({
  preparer() {
    maison();
    lumiereCle();
    cleQuiAvance();
    coches();
    cachet();
    affiches();
    effetsPages.forEach((f) => f());
  },
  /* Intro (2,3 s) : la maison du logo se trace, le logo monte, le filet s'étire, la maison glisse jusqu'à l'objet
     d'ouverture de la page et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-maison path', { strokeDashoffset: 80 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.12, ease: 'power2.inOut' }, 0.05)
      .fromTo('.ouverture-nom', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }, 0.35)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.55)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.95);
    versObjet(tl, { a: 1.0 });
    tl.call(arriveePage, null, 1.45);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-ligne > span, .ouv-anime, .page-anime, .page-ligne > span', { clearProps: 'transform,opacity' });
    $$('.ouv, .page-ouv').forEach((s) => s.classList.add('joue'));
  },
  arrivee() { arriveePage(0.1); },
});

/* Premier écran de chaque page : titre ligne à ligne, puis le reste. */
function arriveePage(delai = 0) {
  if (!gsap) return;
  const ouv = $('.ouv, .page-ouv');
  if (!ouv) return;
  const lignes = $$('.ouv-ligne > span, .page-ligne > span', ouv), autres = $$('.ouv-anime, .page-anime', ouv);
  const tl = gsap.timeline({ delay: typeof delai === 'number' ? delai : 0, onComplete: () => ouv.classList.add('joue') });
  tl.fromTo(lignes, { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' })
    .fromTo(autres, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out' }, 0.25);
}
