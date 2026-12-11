# Plans · E-mmo · direction A « La maison bruxelloise »

Palette : pierre claire #EEEDE8 (dominant), pierre foncée #E3E1DA (rythme), marine du logo #1F2B40 (texte, bandes, moment, pied), brique #A63F24 (boutons, texte blanc 6,3:1), sable du logo #CDBF9F (filets), orange des affiches #F07D00 (moment et affiches seulement).
Polices : Gloock (titres, très grands, unis ; un mot en brique sur l'ouverture et deux titres au plus) · Schibsted Grotesk (texte).
Voile : `rideau` (deux battants de porte marine, la maison du logo au centre).

## Plan du site (v1)
- **Accueil** `/`
  1. Ouverture (pierre) : titre « Votre bien, entre de bonnes mains. », phrase, « Estimer mon bien » (contact ?sujet=estimation), « Voir nos biens » (Immoweb), info clé « Estimation gratuite et sans engagement » ; à droite la clé dans la porte (Grok, carré), qui respire.
  2. **Le moment · la maison** (marine, plein écran, `data-moment`) : façade bruxelloise dessinée au crépuscule ; 7 ouvertures-boutons : rez vitrine = Vendre (affiche orange « À VENDRE » + numéro), porte = Contact, 1er = Louer (affiche « À LOUER ») et Estimer, 2e = Gérer et Conciergerie, combles = Conseils. Fiche à côté : métier, phrase, prix réel, lien. Remplace le bloc « services ».
  3. Une vente, étape par étape (pierre) : six étapes, une clé avance sur un trait au défilement.
  4. Propriétaires bailleurs (pierre foncée) : « Un loyer de commission, puis plus rien à gérer » ; quatre missions de conciergerie cochées ; photo boîte à outils.
  5. Agréée et assurée (pierre) : n° IPI 509.893, AXA 730.390.160, code de déontologie ; cachet qui se pose.
  6. Nos biens (marine) : annonces sur Immoweb ; affiches « À vendre » et « À louer » qui se collent.
  7. Conseils (pierre) : trois derniers articles d'Angelique Liakos, cascade.
  8. Appel final (pierre foncée) : « Parlons de votre bien » ; maison du logo qui se dessine, porte qui s'ouvre ; téléphone, WhatsApp, e-mail.
- **Services** `/services` : ouverture « grand titre puis bandeau » (trousseau en bandeau large) ; Vendre et estimer (affiche + mètre) · Louer (clé qui tourne) · Gérer et conciergerie (calendrier, missions) · Investir et conseils · bande courte de fin.
- **Honoraires** `/honoraires` : ouverture « prix en très grand » (0 € l'estimation, stylo à côté) ; la grille (ticket qui s'imprime) · calcul de la commission de location (HTVA, TVAC 21 %, illustratif) · ce qui est offert (tampon) · carte courte de fin.
- **Conseils** `/conseils` : ouverture magazine (la Une : dernier article, date, autrice) ; rubriques filtrables (Acheter, Louer, Investir, Réglementation) ; articles en cartes (vignettes du blog) ; rappel lettre ? non : fin sur le contact.
- **Contact** `/contact` : ouverture scindée (carte dessinée du quartier, point qui pulse sur la Rue du Luxembourg 16b) ; formulaire (sujet prérempli) ; coordonnées, WhatsApp, Instagram, Immoweb ; mentions IPI.
- **404** : « Ce bien n'est plus sur le marché. » ; tableau à clés au crochet vide.

## Plan d'animation
- Intro (2,3 s) : panneau marine ; 0,3 s la maison du logo se trace en sable ; 0,8 s « E-MMO » monte ; 1,1 s le filet sable s'étire ; 1,3 s le logo glisse vers la clé (data-iris-centre) et le panneau s'ouvre en cercle ; 1,6 s le titre monte ligne à ligne, boutons et info en fondu ; 2,3 s fin. Puis boucle : la photo respire, un reflet chaud passe sur la porte.
- Ouvertures intérieures : services (titre en lignes, bandeau qui s'ouvre en rideau, onglets en cascade) ; honoraires (le 0 € qui compte, ticket qui se déroule) ; conseils (filet de la Une qui se trace, cartes en cascade) ; contact (carte qui se trace, point qui pulse) ; 404 (crochet vide qui se balance).
- Petites animations (data-effet) : `fenetres` (moment), `lumiere-cle` (ouverture), `cle-qui-avance` (étapes), `coches` (bailleurs), `cachet-ipi` (confiance), `affiches` (biens), `maison-trace` (appel final), `metre` (services), `cle-tourne` (services), `ticket` (honoraires), `tampon-offert` (honoraires), `onde-carte` (contact), `crochet` (404).
- Bibliothèque : lignes et mots sur les titres, cascade sur les cartes, rideau et parallaxe sur les photos, zoom.

## Plan des images
Logo vectorisé (potrace). Grok : 9 objets et matières (clé dans la porte, trousseau, stylo, journaux, boîte à outils, cartons, clé tendue, mètre, tableau à clés), jamais un bien, jamais Bruxelles. Vignettes des articles : les images du blog actuel (banque d'images, en petit). Façade, carte du quartier, affiches : dessinées en code.
