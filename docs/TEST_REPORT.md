# Rapport de tests et de qualité — Portfolio Basr Hicham

**Date des vérifications :** 15 décembre 2026  
**Branche :** `feat/portfolio-v2` (aucune modification de `main`, aucune fusion, aucun déploiement)  
**Environnement :** Windows, Node.js 22.19.0, npm 10.9.3, Next.js 14.2.35, React 18.3.1, TypeScript 5, Tailwind CSS 3.4, Vitest 2.1.9, Chromium headless (Playwright) pour les tests navigateur.

---

## 1. Synthèse

| Domaine | Résultat | Détail |
|---|---|---|
| TypeScript (`npm run typecheck`) | ✅ 0 erreur | `tsc --noEmit` |
| ESLint (`npm run lint`) | ✅ 0 erreur, 0 avertissement | `next lint` |
| Tests unitaires (`npm test`) | ✅ 21/21 | 2 fichiers : contact (11), contenu (10) |
| Build production (`npm run build`) | ✅ succès | 19 pages/ressources générées, 7 fiches projets SSG |
| Tests API contact | ✅ conformes | 400, 413, 422, 429, 503 avec repli, 405 |
| Navigation desktop | ✅ 9 pages + 4 fiches contrôlées | HTTP 200, 1 seul `h1`, aucun débordement horizontal |
| Navigation mobile (390×844) | ✅ 8 pages | Aucun débordement horizontal |
| Liens internes | ✅ 29/29 valides | Aucun lien cassé |
| Images et médias | ✅ tous chargés | 0 image cassée ; façade du reportage Le Métropolis affichée, iframe Google Drive chargé après clic |
| Accessibilité automatisée (axe-core, WCAG A/AA) | ✅ 0 violation | 10 pages testées après corrections |
| SEO technique | ✅ complet | Titres, descriptions, canonical, OG, JSON-LD, sitemap, robots |
| En-têtes de sécurité | ✅ actifs | CSP, HSTS, nosniff, DENY, Referrer-Policy, Permissions-Policy |
| Envoi réel d’e-mail (Resend) | ⚠️ non testé de bout en bout | Aucune clé fournisseur dans l’environnement ; repli mailto vérifié |
| Lighthouse complet | ⚠️ non exploité | Trace de performance interrompue (`NO_NAVSTART`) dans cet environnement ; voir § 9 |

---

## 2. Vérifications statiques

### TypeScript
```
> tsc --noEmit
(exit code 0, aucune sortie)
```

### ESLint
```
> next lint
✔ No ESLint warnings or errors
```

### Build de production
```
✓ Compiled successfully
✓ Generating static pages (19/19)
```
Extrait de la table de routes :

| Route | Type | Taille | First Load JS |
|---|---|---|---|
| `/` | Statique | 612 B | 102 kB |
| `/a-propos` | Statique | 603 B | 97,1 kB |
| `/competences` | Statique | 603 B | 97,1 kB |
| `/projets` | Statique | 3,33 kB | 105 kB |
| `/projets/[slug]` (×7) | SSG | 612 B | 102 kB |
| `/audiovisuel` | Statique | 1,83 kB | 98,3 kB |
| `/methode` | Statique | 603 B | 97,1 kB |
| `/contact` | Statique | 4,30 kB | 91,6 kB |
| `/api/contact` | Dynamique | — | — |
| `/_not-found` | Statique | 138 B | 87,4 kB |
| `/icon.png`, `/robots.txt`, `/sitemap.xml` | Statiques | — | — |

JS partagé : **87,3 kB**. Aucune dépendance 3D, GSAP, Lenis, Motion ou EmailJS dans le bundle final (370 paquets retirés de `node_modules`).

---

## 3. Tests unitaires (Vitest)

Commande : `npm test` — **2 fichiers, 22 tests, 22 réussis** (mise à jour du 27 décembre 2026, ajout de Météo Orpin).

### `tests/contact.test.ts` — 11 tests
- accepte et normalise un message valide (e-mail en minuscules, champs trimmés) ;
- refuse un payload non objet ;
- signale les champs manquants ou invalides (nom, e-mail, motif, message, consentement) ;
- rejette un message de plus de 3 000 caractères ;
- rejette le pot de miel rempli ;
- accepte le consentement transmis comme chaîne (`"on"`) ;
- construit l’e-mail avec sujet lisible et échappe le HTML (anti-injection) ;
- échappe `<`, `>`, `"`, `'`, `&` ;
- libellé générique pour un motif inconnu ;
- construit un lien `mailto:` prérempli, encodé, avec organisme ;
- utilise l’adresse de destination fournie.

### `tests/content.test.ts` — 11 tests
- 8 projets aux slugs uniques ;
- chaque projet possède un statut valide, une maturité, des limites, ≥ 3 métriques, ≥ 3 couches d’architecture ;
- répartition exacte : 3 productions, 2 démonstrateurs, 3 prototypes ;
- Vision Field Control contient un avertissement d’absence d’affiliation avec une entreprise ou une marque existante ;
- Météo Orpin est documenté en production avec ses liens (application en ligne, code source) et ses limites (statistiques descriptives, aucune incertitude calculée, données Open-Meteo) ;
- tous les médias locaux référencés (CV, captures projets) existent dans `public/` et ne sont pas vides ;
- le reportage Résidence Le Métropolis pointe vers le bon fichier Google Drive (vue et lecteur intégré), affiche la contrainte 1h30, comporte 4 chapitres, 3 blocs performance et 3 blocs techniques, et plus aucune référence Student Up dans la section audiovisuelle ;
- aucun numéro de téléphone, aucune chaîne de connexion PostgreSQL, aucune clé `sk-…` ou `npg_…` dans le contenu du site ;
- aucune métrique marketing non vérifiée d’ECU Master Lab (« 98 % », « 10K », « 45 s ») dans ses métriques ;
- la photo de profil (`images/logo/hicham-basr-portrait.webp`), l’icône (`icon.png`) et le CV PDF sont présents et non vides ;
- aucune mention « Disponible à partir de février 2027 », « Paris / Île-de-France », « Île-de-France », « février 2027 », « Localisation » ou « Mobilité » ne subsiste dans le contenu publié.

---

## 4. Tests de l’API de contact

Route : `POST /api/contact` (`runtime = nodejs`, dynamique).

| Cas | Requête | Réponse attendue | Observé |
|---|---|---|---|
| JSON invalide | `{bad` | 400 | ✅ 400 `Requête invalide.` |
| Champs manquants | `{ name: "A" }` | 422 avec erreurs par champ | ✅ 422, champs `name, email, subject, message, consent` |
| Pot de miel rempli | `website: "x"` | 422 | ✅ 422, champ `form` |
| Corps trop volumineux | > 20 000 octets | 413 | ✅ 413 |
| Payload valide sans fournisseur configuré | message complet | 503 + `fallback: true` + lien mailto | ✅ 503 `CONTACT_NOT_CONFIGURED`, lien `mailto:basrhicham@gmail.com` prérempli |
| Dépassement de quota | > 5 requêtes / 15 min / IP | 429 | ✅ 429 `Trop de messages envoyés` |
| Méthode GET | `GET /api/contact` | 405 + `Allow: POST` | ✅ 405, `Allow: POST` |

**Non testé :** l’envoi réel via Resend (nécessite `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`). Le chemin d’erreur fournisseur (502 + repli mailto) est implémenté et partage la même réponse de repli que le 503.

---

## 5. Tests navigateur (Chromium headless via Playwright)

### Pages et rendu
- **Desktop 1440×900 :** `/`, `/a-propos`, `/competences`, `/projets`, `/projets/student-up`, `/projets/smart-bien-maroc`, `/audiovisuel`, `/methode`, `/contact` — HTTP 200, un seul `h1`, `scrollWidth = clientWidth = 1440`.
- **Mobile 390×844 :** `mêmes pages clés` (`/`, `/a-propos`, `/competences`, `/projets`, `/projets/student-up`, `/audiovisuel`, `/methode`, `/contact`) — HTTP 200, `scrollWidth = clientWidth = 390`.
- Toutes les révélations au scroll deviennent visibles (`hiddenReveals = 0`), aucune image cassée après défilement complet.
- Les 7 fiches projets et 4 URL techniques (sitemap, robots, OG, CV, icône, API) répondent 200 ; l’API en GET répond 405.

### Interactions
| Scénario | Résultat |
|---|---|
| Filtre Projets — « Tous les projets » | 8 fiches affichées (7 avant l’ajout de Météo Orpin) |
| Filtre Projets — « Prototypes » | 3 fiches affichées |
| Filtre Projets — « En production » | 3 fiches affichées (2 avant l’ajout de Météo Orpin) |
| Retour « Tous les projets » | 8 fiches, région `aria-live` : « 8 projets affichés. » |
| Menu mobile — ouverture | `aria-expanded="true"`, `body overflow: hidden`, 10 liens visibles |
| Menu mobile — touche Échap | `aria-expanded="false"`, scroll restauré |
| Menu mobile — clic sur « Projets » | navigation vers `/projets`, scroll restauré |
| Reportage Audiovisuel — avant clic | façade click-to-play affichée, aucun iframe Google Drive chargé |
| Reportage Audiovisuel — clic sur « Lancer la vidéo » | iframe chargé vers `https://drive.google.com/file/d/1Zsqk3GK7p4DjgkXe-pLMx-1gEX2eRYsg/preview`, titre accessible « Reportage — Résidence Le Métropolis : l’habitat inclusif à Chessy » |
| Reportage Audiovisuel — contenu | titre, 4 chapitres, performance production, compétences techniques, aucun ancien média Student Up |
| Accès Google Drive en anonyme | ⚠️ le fichier renvoie actuellement la page de connexion Google (401) : partage « Tout le monde peut voir » à activer pour la lecture publique |
| Formulaire — envoi réel sans fournisseur | affiche l’alerte et le bouton « Ouvrir dans mon logiciel de messagerie » avec lien `mailto:` prérempli (sujet, corps, expéditeur) |
| Formulaire — réponse 200 simulée | affiche « Message transmis. » et le bouton « Envoyer un autre message » |
| Liens internes (8 pages + ancres) | 29 liens uniques vérifiés, 0 cassé |

### Journal console
Aucune erreur JavaScript (`pageerror`) ni erreur de ressource sur les pages. Seule erreur console attendue : le statut HTTP 503 du formulaire lorsqu’aucun fournisseur n’est configuré (comportement normal, géré par l’interface).

---

## 6. Accessibilité

Outil : **axe-core** (règles `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`), injecté après défilement complet des pages.

- **Résultat final : 0 violation sur 10 pages** (`/`, `/a-propos`, `/competences`, `/projets`, `/projets/student-up`, `/projets/ecu-master-lab`, `/projets/smart-bien-maroc`, `/audiovisuel`, `/methode`, `/contact`).

Corrections apportées pendant la phase qualité :
1. **Contraste** : `--mist-dim` éclairci de `#667389` à `#7f8ca3` (les labels monospace 9–10 px passaient de 3,9–4,17:1 à ≥ 4,5:1 sur les fonds nuit et panneau).
2. **Nom accessible du logo** : suppression des `aria-label` redondants sur les liens de marque (le texte visible « Basr Hicham AI Product Builder » constitue désormais le nom accessible ; la photo du logo est décorative avec `alt=""`).
3. **Structure de liste** : la frise chronologique de `/a-propos` utilise des `<li>` comme enfants directs de `<ol>` (les `div` de révélation sont à l’intérieur).

Autres garanties vérifiées par revue de code :
- lien d’évitement « Aller au contenu », focus visible cyan 2 px ;
- `aria-expanded` / `aria-controls` sur le menu mobile, fermeture Échap, verrouillage/déverrouillage du scroll ;
- labels explicites pour tous les champs, `required`, `autocomplete`, consentement, `role="alert"` / `role="status"` ;
- `alt` descriptifs sur toutes les images de contenu, images décoratives en `alt=""` ou `aria-hidden` ;
- respect de `prefers-reduced-motion` et fallback `noscript` pour les contenus révélés au scroll.

---

## 7. SEO et sécurité

### SEO
- Titre d’accueil : `Basr Hicham — AI Product Builder | Concepteur de solutions IA`.
- Titres spécifiques sur les 9 pages et 7 fiches (`%s · Basr Hicham`).
- Descriptions uniques par page, canonical sur chaque route, Open Graph + Twitter Card, image OG 1200×630.
- JSON-LD `Person` et `WebSite` valides structurellement, sérialisés avec échappement `<` → `\u003c`.
- `sitemap.xml` contient les 14 URLs (7 pages + 7 fiches), `robots.txt` autorise `/` et bloque `/api/`.
- Un seul `h1` par page ; hiérarchie de titres cohérente ; URLs propres en français.
- Contenu rendu côté serveur, indépendant de JavaScript pour l’essentiel.

### Sécurité
En-têtes appliqués à toutes les routes (`next.config.mjs`) :

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Cross-Origin-Opener-Policy: same-origin
Strict-Transport-Security: max-age=63072000; includeSubDomains
```
- Aucun secret côté client ; la clé Resend (si configurée) reste exclusivement côté serveur.
- Formulaire : validation stricte, limite de taille 20 Ko, pot de miel, rate limiting 5 requêtes / 15 min / IP, échappement HTML des e-mails, messages d’erreur génériques sans fuite d’information.
- Aucune base de données, aucun cookie de suivi, aucun traceur analytique.
- Validation des liens externes en `target="_blank" rel="noopener noreferrer"`.

---

## 8. Performance observée (environnement local)

| Page | Ressources | Poids transféré | DCL | Load |
|---|---:|---:|---:|---:|
| `/` desktop | 27 | 420 Ko | 431 ms | 439 ms |
| `/projets/student-up` desktop | 25 | 138 Ko | 67 ms | 116 ms |
| `/contact` desktop | 23 | 79 Ko | 60 ms | 101 ms |
| `/` mobile | 25 | 395 Ko | 370 ms | 377 ms |
| `/projets/student-up` mobile | 24 | 113 Ko | 60 ms | 99 ms |
| `/contact` mobile | 23 | 79 Ko | 49 ms | 67 ms |

- Images servies en AVIF/WebP par `next/image`, captures sources en WebP ≤ 70 Ko. Le reportage Le Métropolis reste hébergé sur Google Drive : la page `/audiovisuel` n’embarque aucun fichier vidéo local et ne charge l’iframe Drive qu’après clic explicite.
- Polices locales, aucune requête tierce à l’exécution.
- Site entièrement prérendu (sauf route API), donc TTFB dépendant uniquement de l’hébergement statique/Vercel.

---

## 9. Limites, points non vérifiés et réserves

1. **Envoi réel du formulaire :** non testé de bout en bout faute de clé Resend. Sans configuration, le formulaire ne prétend pas envoyer : il affiche un message honnête et propose un e-mail prérempli. Une fois Resend configuré, un test réel doit être effectué (voir `docs/DEPLOYMENT.md`).
2. **Lighthouse :** l’exécution locale de Lighthouse 13.4 a échoué sur la trace de navigation (`NO_NAVSTART`) avec le Chromium disponible ; les catégories accessibilité/best-practices/SEO étaient à 100 mais la performance n’a pas pu être mesurée. Les métriques de poids, bundle et temps locaux du § 8 sont fournies à titre indicatif ; un audit Lighthouse sur preview déployée est recommandé.
3. **LinkedIn :** le profil `linkedin.com/in/basr-hicham` provient du CV v5 ; LinkedIn répond 405 aux requêtes HEAD automatisées, donc le contenu du profil n’a pas été inspecté.
4. **Sources déclaratives :** Vision Field Control repose uniquement sur le CV v5 ; certaines métriques Student Up (71 128 lignes, 201 fichiers) sont celles de l’étude de cas publique et diffèrent légèrement du relevé local du 15/12.
5. **Contenus non disponibles :** pas de photo professionnelle, pas d’archives audiovisuelles historiques dans le corpus ; ils ne sont pas simulés. Le reportage Le Métropolis pointe vers un fichier Google Drive non accessible anonymement au moment du test (page de connexion Google) : le partage public doit être activé par le propriétaire. La fiche technique mentionne aussi « 2H chrono » en contradiction avec « 1h30 chrono » : le site affiche 1h30.
6. **Non exécuté volontairement :** aucune fusion dans `main`, aucun push, aucune Pull Request créée, aucun déploiement Vercel, aucune publication — conformément à la consigne de gouvernance.

---

## 10. Reproduction des vérifications

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run start -- -p 3005
# Puis tests navigateur / axe / API sur http://127.0.0.1:3005
```

Les tests navigateur et axe fine-grained ont été exécutés avec le Chromium Playwright présent sur la machine et consignés dans ce rapport ; ils ne sont pas intégrés comme dépendance du projet pour ne pas alourdir le dépôt.

---

## 11. Addendum — mise à jour photo, CV et retrait localisation / disponibilité (15/12/2026, soir)

| Vérification | Résultat |
|---|---|
| `npm run typecheck` / `npm run lint` | ✅ 0 erreur, 0 avertissement |
| `npm test` | ✅ 21/21 (contact 11, contenu 10) |
| `npm run build` | ✅ 19 pages/ressources générées, 7 fiches SSG |
| `/`, `/a-propos`, `/contact` — texte affiché | ✅ aucune occurrence de « Disponible à partir de février 2027 », « Paris / Île-de-France », « Île-de-France » ou « février 2027 » ; plus de « HB » visible |
| Logo photo | ✅ cadre portrait 3:4 (33×44 px navbar et menu mobile, 36×48 px footer), image 360×480 chargée ; favicon avec cadre portrait intégré ; OG avec portrait 46×60 |
| `/icon.png` | ✅ HTTP 200, `image/png`, 50 401 octets |
| `/cv/CV_Hicham_Basr_AI_Product_Builder.pdf` | ✅ HTTP 200, `application/pdf`, 81 521 octets, 1 page, ancien CV sans mention de localisation |
| Accessibilité axe-core (`/`, `/a-propos`, `/contact`) | ✅ 0 violation WCAG A/AA |
| Responsive mobile 390×844 | ✅ `scrollWidth = clientWidth = 390`, menu mobile avec photo |
| Image Open Graph | ✅ photo de profil intégrée, badge « Portfolio · 2026 », plus de mention de localisation |

**Réserves :**
- Le fichier `DOSSIE PHOTO CV/cv python.odt` fourni par le propriétaire contient un script Python et non un CV mis en page ; le PDF publié a été régénéré à partir de son contenu, avec retrait de la ligne « Île-de-France, France ». Les écarts de dates avec la frise du site (EURO.DK 2002–2008 vs 2002–2016 ; Bac+2 1996 vs 1995–1997) sont signalés dans `docs/CONTENT_USED.md`.
- Le dossier source `DOSSIE PHOTO CV/` est conservé intact et ignoré par Git ; seules les versions optimisées (WebP/PNG) sont publiées.
- Les limites précédentes restent valables (partage public Google Drive à confirmer, clé Resend non fournie, pas de déploiement).

---

## 12. Addendum — actualisation de la fiche Météo Orpin (29/12/2026)

Mise à jour éditoriale de la fiche `/projets/meteo-orpin` et de la documentation après l’évolution API-first de Météo Orpin (commits `27217ce` sur `main`, 8 routes API, 124 tests, CI verte, fond de carte Esri Dark Gray après constat que CARTO exige une clé API).

| Vérification | Résultat |
|---|---|
| `npm run typecheck` | ✅ 0 erreur |
| `npm run lint` | ✅ 0 erreur, 0 avertissement |
| `npm test` | ✅ 22/22 (contact 11, contenu 11) — le test Météo Orpin vérifie aussi la mise à jour : 124 tests, ECMWF IFS, CAMS, réanalyse, NWS, quantiles empiriques |
| `npm run build` | ✅ succès, 19 pages/ressources, 8 fiches SSG |

Contenu actualisé : 10 vues, comparaison de 4 modèles et évaluation contre la réanalyse ERA5, qualité de l’air CAMS, dispersion d’ensemble (quantiles empiriques), alertes NWS (États-Unis uniquement), 8 routes API, 124 tests, fond de carte Esri Dark Gray (CARTO exige une clé API), limites et vérification datées du 29 décembre 2026 (commit `cc27e3c`). Documents mis à jour : `src/content/fr/projects.ts`, `docs/CONTENT_USED.md`, `docs/STRATEGY.md`, `docs/AUDIT.md`, `docs/TEST_REPORT.md`, `README.md`.
