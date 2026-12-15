# Contenus utilisés et traçabilité

**Dernier contrôle des sources :** 15 décembre 2026.  
Ce document liste ce qui a été publié, d’où cela provient, et ce qui a été volontairement écarté.

---

## 1. Identité, parcours et contact

| Contenu publié | Source | Vérification / réserve |
|---|---|---|
| Nom « Basr Hicham », fonction « AI Product Builder — Concepteur de solutions IA » | Demande initiale + CV v5 | Concordant |
| Phrase de positionnement et sous-titre | Demande initiale | Repris mot pour mot |
| E-mail `basrhicham@gmail.com` | CV v1 à v5 + commit existant | Affiché sur Contact, footer, CV, métadonnées |
| LinkedIn `linkedin.com/in/basr-hicham` | CV v3, v4, v5 | HEAD LinkedIn 405 (anti-bot) ; non revalidé autrement |
| GitHub `github.com/zakarooo` | CV v3–v5 + API GitHub (HTTP 200) | Validé |
| Localisation Paris / Île-de-France, mobilité Île-de-France | CV v5 | Concordant |
| Disponibilité « à partir de février 2027 » | CV v5 + demande | Formulé « Disponible à partir de février 2027 » |
| Français natif, anglais B1 | CV v5 | Concordant |
| Formation : niveau Bac+2, Technicien Gestion informatique, PGIE (1995–1997) | CV v5 | Non présent dans les CV v1–v4 |
| Expériences : MAMDA/MCMA Rabat 1997–1998 ; EURO.DK 2002–2016 ; Zak Prod mai 2010–aujourd’hui ; indépendant déc. 2025–aujourd’hui | CV v5 | Corrige l’ancien site (« avant 2002 », « designer web ») |
| Certifications Google : AI Fundamentals ; AI for Research and Insights ; AI for Brainstorming and Planning ; AI for Writing and Communicating | CV v3–v5 | Sans date d’obtention ; présentées comme déclarées |
| Postes cibles (AI Product Builder, Concepteur de solutions IA, AI Solutions Developer, AI Agent Developer, AI Automation Specialist, Développeur SaaS) | CV v1 + v5 | Reformulés en « Ce que je recherche » |
| Téléphone `06 66 35 83 52` | CV v5 | **Non affiché sur les pages** ; reste dans le CV PDF téléchargeable |

---

## 2. Projets

### Student Up — En production
- **Sources :** `student-up-showcase/README.md` (7/12/2026), `student up/docs/etat-projet.md` (20/11/2026), `01-donnees-source.md`, `02-pedagogie-methodes.md`, `03-architecture-technique.md`, `13-release-readiness-2026-10-28.md`, contrôle HTTP du 15/12/2026.
- **Publié :** problème de fiabilité d’un LLM ; moteur 156 compétences / 156 générateurs ; Milo (Mastra + Vercel AI SDK) ; outil serveur `checkAnswer` ; le modèle ne reçoit jamais la solution ; Quality Gate ; budget journalier, rate limit, repli OpenRouter ; AIPD, CSP nonce, cookies HttpOnly, MFA admin, sauvegardes AES-256-GCM/R2 ; Stripe, Resend ; chiffres 71 128 lignes, 201 fichiers de test, 1 500+ tests ; limites (parcours pas 100 % déterministe, 7/156 validations pédagogiques, CI interrompue, code privé).
- **Contrôles :** site 200 ; `/api/health` → `status=ok`, `db=ok`, `dbTls=verified`.
- **Réserve :** le relevé local du 15/12 donne 196 fichiers de test et 61 576 lignes `src` ; les chiffres 201 / 71 128 sont donc datés « étude de cas publique, décembre 2026 ».

### DroitSéjour — En production
- **Sources :** dépôt `Bahiu/droitsejour` (code, package.json, i18n, services IA/paiement/PDF), `FINAL_QA_REPORT.md` (05/08/2026), `SYSTEM_AUDIT_REPORT.md`, `DROITSEJOUR_FINAL_AUDIT.md`, `HEALTH-REPORT.md`, contrôle HTTP du 15/12/2026.
- **Publié :** 3 pays (FR, ES, IT) ; 4 langues FR/IT/ES/AR avec RTL ; 511 clés par langue ; RAG Mistral + sources en ligne + repli local ; PDF arabe Amiri (shaping/bidi TS) ; Lemon Squeezy + webhook ; NextAuth, propriété des dossiers, RBAC admin ; rate limiting, CSRF ; 56/56 tests Vitest ; 15 suites Playwright ; QA interne 8,4/10 ; limites (outil informatif, OCR inutilisé, migration proxy, warnings lint, health 404).
- **Réserve :** README du dépôt obsolète sur certaines fonctionnalités ; ne pas reprendre ses mentions « évolutions futures » comme des manques.

### ECU Master Lab — Démonstrateur en ligne
- **Sources :** `ecu-master-lab/README.md`, arborescence backend/frontend, scripts de test, `tous les liens.docx` (URLs uniquement, **sans** les identifiants), API GitHub (licence MIT), contrôle HTTP du 15/12/2026.
- **Publié :** moteur d’analyse modulaire (format, processeur, mémoire, maps, checksums, A2L, DAMOS), routes v1/v2/v3, Mistral en assistance, workflow expert, admin, 4 formats BIN/HEX/ORI/FRF, 2 specs E2E, dépôt MIT, 6 modules de test backend.
- **Écarté :** chiffres de la landing « 10K+ », « 98 % », « 45 s » ; capture de la landing remplacée par un blueprint de principe.
- **Réserve :** endpoint santé backend 404 ; parcours complet non re-testé.

### Immobilier Éco-Report — Démonstrateur en ligne
- **Sources :** `meteo/billan ecologique/README.md`, code backend/frontend, 25 fichiers de tests (159 fonctions `test_`), CI, contrôle HTTP du 15/12/2026.
- **Publié :** 5 sources open data (Etalab, cadastre, Géorisques/BRGM, IGN, ADEME), FastAPI, PostGIS, WeasyPrint, Next.js 15, Leaflet, Docker, CI, licence MIT (README), 159 tests, dégradation gracieuse, score 0–100, journal d’audit.
- **Limites publiées :** score pédagogique, pas de certification officielle, auth et PDF asynchrone à venir, formulations marketing de la landing non reprises comme certifications.

### Smart Bien Maroc — Prototype
- **Sources :** `Documents/smart bien Maroc/` (README.md, `packages/smartbien-mcp-server/src/tools.ts`, `docs/mcp-tools.md`, `MASTER_AUDIT.md` du 12/08/2026).
- **Publié :** flux check → pay → report → verify → partners ; web Next.js 15, API FastAPI, serveur MCP TypeScript, PostGIS ; 8 outils MCP (relevé code) ; rapport 2 pages, SHA-256 + RSA + QR ; interface bilingue FR / AR (RTL) ; 17 tests MCP + 7 tests API (README) ; audit interne 57/100 ; limites (paiement mock, non déployé, repli géocodage fictif, anti-hallucination non branché, README 9 vs code 8).

### MIHOB — Prototype
- **Sources :** `Desktop/mihob` (README, package.json, pages `src/app`, logique `micro-entreprise.ts`, store, PDF, Tauri, historique Git), export statique `out/` servi localement le 15/12/2026, dépôt public `zakarooo/mihob`.
- **Publié :** 15 vues métier, devis/factures, paiements, livre des recettes, déclaration URSSAF (calcul vente/service), PDF jsPDF/AutoTable, PWA + Tauri 2, CI mobile, dépôt public ; limites local-first, pas de backend, pas de sync, pas de certification comptable.

### UXELLO Field Control — Prototype déclaratif
- **Source unique :** CV v5 (décembre 2026).
- **Publié :** RBAC 10 rôles, 2 rôles PostgreSQL à privilèges séparés, 3 environnements, rapports PDF signés + QR, journal d’audit chaîné, tests unitaires/intégration/e2e ; **avertissement d’absence d’affiliation avec VINCI Energies et Uxello**.
- **Non publié :** aucune capture, aucun lien, aucune démonstration.
- **À vérifier :** toutes les caractéristiques techniques sont déclaratives ; aucun dépôt local identifié.

---

## 3. Compétences, méthode et pages

| Page | Sources |
|---|---|
| Accueil | CV v5, projets, étude de cas Student Up, film Student Up |
| À propos | CV v5, demande initiale, projets |
| Compétences | CV v5, README et documents techniques des projets ; les exemples pointent vers les fiches |
| Méthode | Demande initiale (8 étapes), `etat-projet.md`, `13-release-readiness`, `FINAL_QA_REPORT`, `MASTER_AUDIT` Smart Bien, historique OpenCode/PR Student Up |
| Audiovisuel | CV v5 (Zak Prod), `student up/video/` (storyboard, ENGINE_STATUS, masters, QA), film final `student-up-promo-vertical.mp4` |
| Contact | CV v5, contrôle des URLs, choix de minimisation (mobile présent dans le CV mais non affiché sur les pages) |

### Précisions sur la méthode
- « Plus de 120 pull requests tracées » : le dépôt Student Up affiche des PR jusqu’à `#140` (numérotation GitHub, pas un décompte exact de PR fusionnées) ; l’étude de cas publique indique 88 PR fusionnées hors Dependabot. La formulation retenue (« plus de 120 pull requests tracées dans l’historique ») reste prudente.
- « 17 migrations appliquées après sauvegarde » : `13-release-readiness-2026-10-28.md`, section 2.A.
- « 56 tests unitaires et 15 suites Playwright » DroitSéjour : `FINAL_QA_REPORT.md` et liste des fichiers `e2e/*.spec.ts`.

---

## 4. Médias publiés

| Fichier publié | Source | Transformation | Taille |
|---|---|---|---|
| `public/cv/CV_Hicham_Basr_AI_Product_Builder.pdf` | CV v5 | Aucune | 5,2 Ko |
| `public/images/projects/student-up.webp` | Capture du site public | 1440×1000 → WebP q84 | 70 Ko |
| `public/images/projects/droitsejour.webp` | Capture du site public | 1440×1000 → WebP q84 | 48 Ko |
| `public/images/projects/immobilier-eco-report.webp` | Capture du site public | 1440×1000 → WebP q84 | 47 Ko |
| `public/images/projects/mihob.webp` | Capture locale de l’export `out/` | 1440×1000 → WebP q84 | 50 Ko |
| `public/media/student-up/student-up-promo.mp4` | Film final 1080×1920 | H.264/AAC 720×1280, CRF 27, faststart | 2,18 Mo |
| `public/media/student-up/01-hook.webp` … `05-final.webp` | Extraits du film | 720×1280 WebP q84 | 13–37 Ko chacun |
| `public/og-image.png` | Création originale (SVG → PNG) | 1200×630 | 150 Ko |
| `public/icon.svg`, `src/app/icon.svg` | Création originale | SVG | 534 octets |
| `src/app/fonts/InstrumentSerif-*.ttf` + `OFL.txt` | Google Fonts | Aucune | ~70 Ko chaque |

---

## 5. Éléments volontairement non publiés

- Anciens projets et chiffres non sourcés de l’ancien portfolio.
- Chiffres marketing ECU Master Lab et formulations « certifiées / officielles » d’Éco-Report.
- KS Chauffeur Privé (domaine parqué), Data Sense Pro (hors sélection), Atelier Print IA (sans corpus).
- Captures d’écran internes, journaux, bases de données, variables d’environnement, code source privé Student Up, code propriétaire.
- Secrets et identifiants trouvés dans les dossiers projets, notamment `ecu-master-lab/tous les liens.docx`, les fichiers `.env*` et `backups/admin-password-*.txt`.
- Numéro de mobile sur les pages HTML (conservé uniquement dans le CV PDF).
- Toute image générée présentée comme une capture réelle, toute archive audiovisuelle simulée, toute photo professionnelle inventée.

---

## 6. Éléments restant à compléter par le propriétaire

1. **Formulaire :** créer une clé Resend, vérifier un domaine d’envoi (ou utiliser l’adresse de test Resend pour les premiers essais), définir `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` ; sans cela, le formulaire valide les champs et propose un e-mail prérempli (mailto).
2. **Domaine :** définir `NEXT_PUBLIC_SITE_URL` avec l’URL canonique finale avant mise en ligne.
3. **Audiovisuel :** ajouter 6 à 12 archives historiques (films, publicités, clips, documentaires, photographies) avec autorisations de diffusion, si leur publication est souhaitée.
4. **UXELLO :** si le prototype doit être davantage valorisé, fournir un dépôt ou des captures et confirmer les chiffres déclaratifs.
5. **LinkedIn :** vérifier l’URL publique exacte du profil.
6. **Photo professionnelle :** ajouter un portrait si disponible et validé.
7. **Revue trimestrielle :** actualiser les chiffres datés (tests, CI, statuts, disponibilité).
