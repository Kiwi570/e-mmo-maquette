# Rapport d’audit

Projet : `e-mmo-maquette` · 11/12/2026 17:00:39 · 3 min · 5 page(s) · audit standard ciblé sur /,/conseils,/contact,/services,/honoraires (étapes : fichiers, mesures, mouvement)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261211-165722-standard-cible-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **15**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (55), balayage (5), mouvement (10), effets du plan (14), souris immobile (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-163626-rapide | rapide | toutes | toutes | 0 | 5 | 1 | complet |
| 20261211-164144-standard | standard | toutes | toutes | 6 | 22 | 1 | échecs |
| **20261211-165722-standard-cible-partiel** (celle-ci) | standard | /,/conseils,/contact,/services,/honoraires | fichiers, mesures, mouvement | 3 | 15 | 0 | échecs |

## Échecs

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/conseils` — section#debut > div.pc-tete > h1.page-titre « Les conseils de l'agence. » — haut 370 px, bas 441 px, zone 65–390 px _(844×390 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/conseils` — section#debut > div.pc-tete > p.page-anime:nth-of-type(4) > a.bouton « Lire le dernier article » _(844×390 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/services` — page large de 332 px — largeurs : 320 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (8)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#bailleurs > figure.media.bailleurs-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/conseils` — section#debut > figure.media.une-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/honoraires` — section#debut > figure.media.ph-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#debut > figure.media.ps-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#vendre > div.sv-vendre-visuels:nth-of-type(2) > figure.media.sv-media-large > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — div#estimer > figure.media.sv-media-petit > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#louer > figure.media.sv-louer-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/conseils` — section#debut > div.pc-tete > p.page-anime.petit:nth-of-type(3) « 11 articles, du 31 mai 2024 au 13 août 2025 » _(844×390 normal)_

### section sans visuel (5)

- **section sans visuel** — `/conseils` — section#question « Votre question n'est pas ici ? Posez-la directemen » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/conseils` — section#debut « CONSEILS Les conseils de l'agence. 11 articles, du » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/contact` — section#formulaire « Votre demande. Estimation, vente, location, gestio » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/honoraires` — section#fin « Le forfait de vente pour votre bien ? Il dépend du » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/services` — section#fin « Une question sur votre bien ? Un appel suffit pour » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 35 min de travail pour 55 min de budget, 4 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /conseils, /contact, /honoraires, /services.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /conseils 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /honoraires 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /services 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /conseils 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /honoraires 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /services 390×844 : 6 section(s) sur 6 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/conseils,/services --seulement=fichiers,mesures
```
