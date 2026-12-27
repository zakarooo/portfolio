# Rapport de changements — Pull Request (à ouvrir)

**Branche source :** `feat/portfolio-v2`  
**Branche cible :** `main`  
**Titre proposé :** `feat(portfolio): refonte multi-pages éditoriale centrée sur les preuves`

> **État :** modifications commitées localement sur `feat/portfolio-v2`. La branche n’a pas été poussée, aucune Pull Request n’a été ouverte, `main` n’a pas été modifiée, aucun déploiement n’a été effectué. Ces actions nécessitent l’autorisation explicite du propriétaire.

---

## Résumé

Refonte complète du portfolio de Basr Hicham à partir de l’audit du corpus documentaire (CV v5, dépôts et documentations de projets, étude de cas publique Student Up, contrôles en ligne du 15 décembre 2026). Le volet audiovisuel met en avant le reportage terrain « Résidence Le Métropolis : l’habitat inclusif à Chessy ».

L’ancien site one-page « AI Innovation Lab » est remplacé par un site éditorial de 9 pages (+ 7 fiches projets) qui distingue explicitement **production**, **démonstrateur en ligne** et **prototype**, et qui expose pour chaque projet le contexte, l’architecture, les résultats vérifiables et les limites.

---

## Changements principaux

### Contenu et positionnement
- Positionnement `AI Product Builder — Concepteur de solutions IA`. Les mentions de localisation (« Paris / Île-de-France ») et de disponibilité (« février 2027 ») ont été retirées à la demande du propriétaire de toutes les pages, métadonnées, JSON-LD et de l’image Open Graph.
- Suppression des affirmations non étayées de l’ancien site (100+ produits, 6 plateformes en production, projets fictifs, chiffres marketing ECU, dates erronées).
- 8 projets documentés : Student Up, DroitSéjour, Météo Orpin, ECU Master Lab, Immobilier Éco-Report, Smart Bien Maroc, MIHOB, Vision Field Control (avec avertissement d’absence d’affiliation à une entreprise ou une marque existante).
- Timeline corrigée d’après le CV v5 : PGIE 1995–1997, MAMDA/MCMA 1997–1998, EURO.DK 2002–2016, Zak Prod depuis 2010, indépendant depuis décembre 2025.
- **Ancien CV** téléchargeable (PDF régénéré depuis `DOSSIE PHOTO CV/cv python.odt`, sans mention de localisation) ; e-mail, LinkedIn et GitHub validés ; numéro mobile non affiché sur les pages.
- **Photo de profil** du dossier `DOSSIE PHOTO CV` utilisée comme logo (navbar, menu mobile, footer), favicon (`/icon.png`) et image Open Graph, en remplacement du monogramme « HB ».
- Volet audiovisuel fondé sur le reportage terrain **Résidence Le Métropolis : l’habitat inclusif à Chessy** (1h30 chrono sur le terrain, 3 interviews, 11 logements PMR, Google Drive), déroulé en 4 chapitres, performance production, compétences techniques et passerelle image → produit ; archives historiques annoncées sur demande.

### Pages et fonctionnalités
- `/` : hero typographique, carte `system.map` (« Le modèle propose. Le serveur décide. »), positionnement, preuves chiffrées, projets phares, audiovisuel, méthode, CTA.
- `/a-propos` : récit, trois convictions, frise chronologique, formation, certifications, rôles cibles.
- `/competences` : 7 domaines avec exemples liés aux projets + stack transverse.
- `/projets` : liste filtrable par statut (client), légende et compteurs.
- `/projets/[slug]` : 7 fiches SSG complètes (contexte, objectif, solution, fonctionnalités, architecture, défis, résultats, limites, liens, projet suivant).
- `/audiovisuel` : lecteur Google Drive click-to-play, fiche technique du reportage, 4 chapitres, performance & compétences terrain, passerelle, archives.
- `/methode` : 8 étapes avec livrables et preuves, 4 règles de gouvernance des agents.
- `/contact` : coordonnées, CV, formulaire accessible avec validation serveur, anti-spam, rate limiting, Resend et repli mailto prérempli.
- `not-found`, `sitemap.xml`, `robots.txt`, `icon.png`, `og-image.png`, JSON-LD `Person` + `WebSite` (sans adresse).

### Design et technique
- Nouvelle direction artistique « blueprint éditorial » : bleu nuit, papier, cyan, Geist + Instrument Serif (OFL, auto-hébergée).
- Suppression des dépendances lourdes inutilisées (three, react-three-fiber, drei, gsap, lenis, motion, emailjs, nodemailer, analytics) : 370 paquets retirés du projet.
- Rendu statique/SSG, 87,3 kB de JS partagé, first load 91–105 kB.
- Accessibilité : 0 violation axe-core WCAG A/AA sur 10 pages, contrastes corrigés, structure de listes et noms accessibles des logos corrigés, `prefers-reduced-motion`, fallback `noscript`.
- Sécurité : CSP, HSTS, `nosniff`, `X-Frame-Options: DENY`, `Permissions-Policy`, `Referrer-Policy`, `COOP` ; aucun secret dans le dépôt.
- Documentation : `docs/AUDIT.md`, `STRATEGY.md`, `DESIGN.md`, `CONTENT_USED.md`, `TEST_REPORT.md`, `DEPLOYMENT.md`, `PR_REPORT.md`.

---

## Fichiers notables

- **Ajoutés :** `src/app/{a-propos,competences,projets,projets/[slug],audiovisuel,methode,contact,api/contact}/`, `src/components/{layout,ui,projects,contact}/`, `src/content/`, `src/lib/contact.ts`, `tests/`, `public/`, `docs/`.
- **Modifiés :** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `next.config.mjs`, `tailwind.config.ts`, `package.json`, `package-lock.json`, `README.md`, `postcss.config.mjs`.
- **Supprimés :** anciens composants 3D/effets/curseur/sections one-page, `src/lib/animations.ts`, `src/lib/utils.ts`, `src/app/favicon.ico`, anciens `icon.svg` (remplacés par `public/icon.png` issu de la photo), anciens médias Student Up.

---

## Vérifications effectuées

| Vérification | Résultat |
|---|---|
| `npm run typecheck` | ✅ 0 erreur |
| `npm run lint` | ✅ 0 erreur, 0 avertissement |
| `npm test` | ✅ 21/21 (2 fichiers) |
| `npm run build` | ✅ 19 pages/ressources générées, 7 fiches SSG |
| API contact (400/405/413/422/429/503 + repli) | ✅ conforme |
| Navigateur desktop/mobile, filtres, menu, vidéo, formulaire | ✅ conforme |
| Liens internes | ✅ 29/29 |
| axe-core WCAG A/AA (10 pages) | ✅ 0 violation |
| En-têtes de sécurité | ✅ actifs |
| Envoi réel Resend | ⚠️ non testé (clé fournisseur absente) |

Détails complets : `docs/TEST_REPORT.md`.

---

## Points d’attention pour la revue

1. **Contenu factuel :** vérifier que les formulations sur Student Up (71 128 lignes / 201 fichiers issus de l’étude de cas publique, 1 500+ tests), DroitSéjour (QA 8,4/10 du 05/08/2026) et Vision Field Control (déclaratif CV v5) conviennent.
2. **Vidéo Google Drive :** le fichier `1Zsqk3GK7p4DjgkXe-pLMx-1gEX2eRYsg` doit être partagé en « Tout le monde peut voir » pour être lu par les visiteurs anonymes ; la CSP autorise désormais `frame-src https://drive.google.com`. La fiche technique indique « 2H chrono » à une ligne mais « 1h30 chrono » dans le titre, la contrainte et la demande : **1h30 est affiché**, à confirmer.
3. **Vision Field Control :** le nom et le contexte sont encadrés par un avertissement explicite ; ne pas retirer cette mention.
4. **Formulaire :** configurer Resend avant mise en production ; sans clé, le repli mailto est volontaire et fonctionnel.
5. **URL canonique :** définir `NEXT_PUBLIC_SITE_URL` avant déploiement.
6. **Audiovisuel / photo :** archives historiques et portrait à compléter par le propriétaire s’il souhaite enrichir ces sections.

---

## Checklist avant fusion (après autorisation)

- [ ] Relecture éditoriale et factuelle par le propriétaire
- [ ] Variables d’environnement configurées sur la Preview
- [ ] Test réel du formulaire avec Resend
- [ ] Vérification de l’URL canonique, du sitemap et de l’aperçu Open Graph
- [ ] Validation du rendu sur Preview
- [ ] Autorisation explicite de fusion et de déploiement
