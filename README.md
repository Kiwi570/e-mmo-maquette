# E-mmo · maquette (v2)

Maquette du nouveau site d'E-mmo, agence immobilière agréée IPI à Bruxelles. Adresse : https://e-mmo-maquette.vercel.app

Direction « La maison bruxelloise » : pierre claire, marine et sable du logo, brique pour les boutons. Titres en Gloock, texte en Schibsted Grotesk. Sur l'accueil, la façade d'une maison bruxelloise s'allume fenêtre par fenêtre au défilement (ou au toucher) : un métier de l'agence et son prix par fenêtre, la porte mène au contact.

Pages : accueil, services, honoraires, conseils, contact, page introuvable (404).

## Ce que le client doit fournir (à compléter)

- **Mentions légales** : dénomination exacte, forme juridique, siège, numéro d'entreprise (BCE) et TVA, hébergeur (Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis, adresse vérifiée le 11 décembre 2026 dans les conditions de Vercel).
- **Politique de confidentialité** (RGPD) : le pied de page et le formulaire l'annoncent « à compléter ».
- **Agrément** : numéro IPI 509.893, assurance AXA Belgium SA police 730.390.160 (repris du site actuel, à confirmer).
- **Une seule adresse** : le site actuel en donne deux (Rue du Luxembourg 16b dans le pied de page, Rue du Congrès 52 sur la page contact). La maquette affiche la Rue du Luxembourg 16b.
- **Un seul numéro** : le lien WhatsApp du site actuel pointe vers +32 48 61 92 59 (un chiffre manque). La maquette utilise +32 486 13 92 59 partout.
- **Le forfait de vente** : la grille tarifaire dit « commission au forfait HTVA » sans montant. La maquette invite à le demander.
- **Des photos réelles** : aucune photo de bien, de l'agence ni de l'équipe n'existe sur le site actuel (toutes les images sont des photos de banque d'images du blog). À fournir : la vitrine ou la porte de l'agence, Angelique Liakos et l'équipe (si elles le souhaitent), quelques biens vendus ou loués avec l'accord des propriétaires.
- **Les annonces** : la maquette renvoie vers la page Immoweb de l'agence ; un flux des annonces sur le site demandera l'accès à Immoweb ou à l'outil de l'agence.
- **Les articles complets** : la page Conseils montre le titre, la date et un résumé de chaque article ; les textes complets sont à reprendre du blog actuel.
- **Horaires** : aucun horaire n'est donné sur le site actuel, la maquette n'en affiche pas.

## Points signalés

- L'article « La clause suspensive de crédit devient obligatoire » (1er mai 2025) présente comme acquise une mesure qui était, d'après les sources trouvées, une proposition de loi déposée à la Chambre le 25 mars 2025 (doc. 56 0814/001). La maquette titre l'article « Clause suspensive de crédit : ce qui protège l'acheteur » et ne reprend pas le mot « obligatoire ». À vérifier par l'agence.
- Un brouillon Wix (« Votre titre : quels sont vos conseils ou astuces ») est en ligne sur le blog actuel.
- La page contact actuelle a pour adresse « copie-de-général ».

## Crédits

- Illustrations générées (Grok) : clé dans la porte, trousseau, stylo et tampon, journaux, caisse à outils, cartons, clé tendue, mètre pliant, tableau à clés. Chacune porte la mention « Illustration générée » : à garder sur le site final.
- Vignettes des articles : images du blog actuel (banque d'images Wix), à remplacer par des images dont l'agence a les droits si besoin.
- Façade, plan du quartier, affiches « À vendre / À louer », cachet IPI : dessinés en code.
- Polices : Gloock et Schibsted Grotesk (licence SIL Open Font License), hébergées avec le site.

## À la mise en ligne définitive

- Retirer : la consigne noindex (balise robots dans les pages, en-tête X-Robots-Tag dans vercel.json), le formulaire simulé (le brancher sur une vraie adresse), la mention « Maquette de travail » du pied de page, les mentions « à compléter ».
- Garder : la mention « Illustration générée » sous chaque image créée par IA.

## Technique

Site statique généré : les textes sont dans `donnees/textes/fr.json` et `donnees/*.json`, les pages dans `source/pages/`, puis `node outils/generer.mjs`. Ne jamais modifier les fichiers `.html` à la main.
