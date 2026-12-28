# Rapport d’audit documentaire — Portfolio Basr Hicham

**Date de l’audit :** 15 décembre 2026  
**Périmètre principal :** `C:\Users\HOME\Desktop\Bahiu\portfolio` (dépôt Git existant, branche `main`, ancien site Next.js)  
**Corpus documentaire complémentaire :** dossiers de projets adjacents et documents de travail locaux (`Bahiu/`, `Desktop/student up/`, `Desktop/mihob/`, `Documents/smart bien Maroc/`, CV PDF).  
**Statut :** audit clôturé — aucune modification n’a été apportée aux dossiers sources.

---

## 1. Synthèse exécutive

Le dossier `portfolio` ne contenait aucun document de présentation (CV, biographie, plaquette) : uniquement un ancien site vitrine Next.js à page unique. Le corpus exploitable se trouvait dans :

- quatre versions du CV, dont la **version 5 (10 décembre 2026)** fait référence ;
- les dépôts et documentations de **Student Up**, **DroitSéjour**, **ECU Master Lab**, **Immobilier Éco-Report**, **Smart Bien Maroc** et **MIHOB** ;
- l’étude de cas publique **student-up-showcase** et les rapports d’audit/QA internes ;
- un ancien film promotionnel vertical Student Up (écarté par la suite au profit du reportage terrain fourni par le propriétaire) ;
- les sites publics de quatre projets, contrôlés le 15 décembre 2026.

L’ancien site contenait de nombreuses affirmations non étayées ou contredites par les sources : « 100+ produits livrés », « 6 plateformes en production », « 10K+ fichiers ECU », « précision IA 98 % », projets inventés ou non documentés (« Automotive Intelligence Hub », « Digital Workshop Suite », « Connected Garage Platform », etc.), dates de parcours erronées, lien LinkedIn générique, chats/works non sourcés. Ces éléments ont été **écartés**.

Le nouveau portfolio repose sur une règle simple : **un chiffre = une source ; un statut = un niveau de preuve**. Chaque projet distingue production, démonstrateur en ligne et prototype, avec ses résultats vérifiables et ses limites.

---

## 2. Inventaire documentaire

| Source | Type | Contenu identifié | Intérêt pour le portfolio | Exploitabilité | Informations à vérifier / réserve |
|---|---|---|---|---|---|
| `portfolio/` (dépôt Git, branche `main`) | Code Next.js 14 + historique Git | Ancien site one-page « AI Innovation Lab » : Hero 3D, sections About/Platforms/Works/Skills/Contact, 10 commits | Point de départ technique, dépendances, polices Geist, dépôt distant `zakarooo/portfolio` | Remplacé sur une branche dédiée ; historique conservé | Affirmations non prouvées, LinkedIn erroné, dépendances lourdes inutilisées |
| `CV_Hicham_Basr_AI_Product_Builder.pdf` (sans suffixe) | PDF, 2 pages | Version longue : profil, compétences, projets, expériences, postes cibles, langues, mobilité | Bonne base pour les compétences et l’expérience | **Écartée** au profit de la v5 (plus récente et plus sobre) | Mentionne des projets sans dépôt local (Atelier Print IA, Vision Field Control) ; pas de téléphone sur le site public |
| `CV_..._v3.pdf`, `..._v4.pdf` | PDF, 1 page | Versions intermédiaires du CV AI Product Builder | Comparaison éditoriale | Non publiées | Chiffres Student Up (201 fichiers) et mentions identiques à la v5 |
| `CV_..._v5.pdf` (10/12/2026) | PDF, 1 page | **Version de référence** : titre, contacts (e-mail, mobile, LinkedIn, GitHub), profil, compétences, projets, expériences (indépendant, Zak Prod, Euro.dk, MAMDA/MCMA), formation PGIE, certifications Google, langues, disponibilité février 2027 | **Source principale** du contenu biographique et de la page Contact (hors mobile) | **Publiée telle quelle** dans `public/cv/` | Le numéro mobile figure dans le PDF téléchargeable mais n’est pas affiché sur les pages ; LinkedIn `linkedin.com/in/basr-hicham` repris du CV |
| `Desktop/student up/docs/*` (132 fichiers) | Documentation Markdown | `etat-projet.md` (MAJ 20/11/2026), architecture, pédagogie, données, AIPD, audits, release readiness, revues curricula | Détails vérifiables Student Up : 156 compétences, Mastra, RAG, tests, sécurité, limites | Utilisée pour la fiche projet et les compétences | Chiffres évolutifs : dernière mesure locale 1 528 cas / 195 fichiers ; étude de cas publique 201 fichiers ; CI à l’arrêt depuis le 17/11/2026 |
| `student-up-showcase` (GitHub public) | Dépôt + README | Étude de cas publique : garanties anti-fuite, architecture, coûts, sécurité, métriques (71 128 lignes, 201 fichiers de test, 437 commits, 88 PR, 125 documents), pistes d’amélioration | **Meilleure source publique** pour la fiche Student Up | **Utilisée et liée** | Dernière mise à jour 7/12/2026 ; les chiffres sont ceux de l’étude de cas, pas un relevé temps réel |
| `Desktop/student up/video/` et `output/student-up-promo-vertical.mp4` | Vidéo MP4, storyboard, masters, scripts | Film promotionnel vertical 9:16, 54 s, 1080×1920, voix SAPI française, motion design local ; 5 masters READY sur 5, 2 plans photoréalistes BLOCKED | Utilisé dans la première version du portfolio | **Écarté** après demande du propriétaire (remplacé par le reportage Le Métropolis) ; médias supprimés de `public/` | Les masters 01/02 photoréalistes n’avaient jamais été produits |
| Google Drive « Video 1 » (`1Zsqk3GK7p4DjgkXe-pLMx-1gEX2eRYsg`) + fiche technique fournie le 15/12/2026 | Vidéo Google Drive + fiche technique texte | Reportage documentaire / vidéo institutionnelle « Résidence Le Métropolis : l’habitat inclusif à Chessy » : tournage et réalisation terrain en 1h30 chrono, 3 interviews (résident, auxiliaire de vie, chargée de mission), 11 logements PMR, domotique, structure en 4 chapitres, performance production et choix de réalisation | **Nouveau projet vidéo de la rubrique Audiovisuel** et de l’aperçu Accueil | **Publié** : lecteur Google Drive en façade click-to-play, fiche technique intégrale, 4 chapitres, performance et compétences terrain | Contrôle du 15/12/2026 : lien non accessible anonymement (401 / page de connexion Google) → partage « Tout le monde peut voir » à confirmer. Incohérence dans la fiche : « 1h30 chrono » (titre, contrainte, demande) vs « 2H chrono » (une ligne) → **1h30 retenu** |
| `Documents/STUDENT UP.docx`, `charte graphique.docx`, `Voici le bilan complet...docx` | Documents Word | Brief graphique Cosmos, charte, bilans de session (générateurs, tests, audits) | Contexte de direction artistique et de pilotage | Non publiés | Le fichier nommé « charte graphique.docx » contient en réalité un cadre de prompt, sans charte graphique exploitable ; le brief Cosmos, lui, est utile |
| `Bahiu/droitsejour/` | Dépôt Next.js 16 + rapports | Code, 4 dictionnaires i18n, RAG Mistral, PDF arabe Amiri, Lemon Squeezy, `FINAL_QA_REPORT.md` (05/08/2026), audits système/sécurité, 15 specs Playwright | Fiche DroitSéjour, preuves de tests et de sécurité | Utilisée + site public contrôlé | README partiellement obsolète (parle de fonctionnalités « futures » déjà livrées) ; QA interne = auto-évaluation 8,4/10 ; endpoint `/api/health` non exposé (404) |
| `Desktop/Bahiu/ecu-master-lab/` | Dépôt FastAPI + Next.js 14, README, tests | Moteur d’analyse ECU modulaire, routes v1/v2/v3, Mistral, workflow expert, 2 specs E2E, licence MIT | Fiche ECU Master Lab | Utilisée ; blueprint de principe sur le site | Chiffres marketing de la landing (« 10K+ », « 98 % », « 45 s ») non étayés et écartés ; endpoint santé backend 404 lors de l’audit ; dépôt public `zakarooo/Ecu-Master-Lab` |
| `ecu-master-lab/tous les liens.docx` | Word | Liens Vercel/Railway/Neon + **chaîne de connexion PostgreSQL et identifiants** | Aucun pour le site | **Exclu** | **Document sensible** : ne pas publier, ne pas recopier ; une rotation des secrets est recommandée |
| `Bahiu/meteo/billan ecologique/` | Monorepo FastAPI + Next.js 15, README, CI | Application « Immobilier Éco-Report » : 5 sources open data, PostGIS, WeasyPrint, Docker, 25 fichiers / 159 tests backend | Fiche Immobilier Éco-Report | Utilisée + landing publique contrôlée | Formulations marketing de la landing (« données certifiées », « PDF officiel ») à ne pas reprendre comme certification ; pas de dépôt public identifié |
| `Documents/smart bien Maroc/` | Monorepo Next.js/FastAPI/MCP, docs, `MASTER_AUDIT.md` (12/08/2026) | Plateforme PropTech Maroc, serveur MCP, PostGIS, rapport signé RSA/SHA-256, PDF 2 pages, audit sévère (≈57/100, non production-ready) | Fiche Smart Bien Maroc, exemple MCP et gouvernance | Utilisée comme **prototype** | README annonce 9 outils MCP, le code en expose **8** ; paiement mock ; pas de déploiement ; données de repli fictives signalées par l’audit |
| `Desktop/mihob/` | Dépôt Next.js 16 + Tauri 2 + export `out/` | Gestion micro-entreprise : dashboard, clients, devis, factures, paiements, livre des recettes, déclaration, PDF, PWA/Tauri, CI mobile | Fiche MIHOB + capture de l’export local | Utilisée (export statique servi localement) | Prototype local-first sans backend ; dépôt public `zakarooo/mihob` ; pas de SaaS en ligne |
| `CV v5` — volet Vision FIELD CONTROL | Déclaration CV | Prototype 2026 : contrôle d’interventions SSI, RBAC 10 rôles, 2 rôles PostgreSQL, rapports PDF signés, QR code, audit chaîné, 3 environnements, tests | Fiche prototype avec **avertissement d’absence d’affiliation** | Utilisée comme déclaration déclarative uniquement | **Aucun dépôt, capture, site ou document technique retrouvé** ; ne rien présenter comme livré ou validé par une entreprise ou une marque existante |
| `CV v1` — Atelier Print IA | Déclaration CV v1 | Workflow de production graphique assisté par IA, impression grand format, validation humaine | Contexte de compétence | **Non retenu** comme projet détaillé | Absent du CV v5 et du corpus technique ; pas de preuve exploitable |
| `zakarooo/ks-chauffeur-prive-` (GitHub) + `kschauffureprive.fr` | Dépôt public (archive tar) + domaine | Ancien projet client de site VTC, homepage déclarée `kschauffureprive.fr` | Anecdote de parcours | **Écarté** des projets sélectionnés | Le domaine renvoie une page « Parked Domain » Hostinger et le HTTPS échoue ; ne pas annoncer « en production » |
| `zakarooo/portfolio` (GitHub) | Dépôt public | Ancien portfolio « AI Innovation Lab » | Traçabilité | Remplacé sur branche | La homepage GitHub pointe vers une ancienne URL Vercel |
| Captures réalisées pendant l’audit | PNG → WebP | Student Up, DroitSéjour, Immobilier Éco-Report, MIHOB (export local) | Visuels réels des fiches projets | **Publiées** dans `public/images/projects/` | Captures datées du 15/12/2026 ; ECU écarté des visuels (landing aux chiffres non prouvés) → schéma de principe |
| `CV v5` + brief | Données de contact | E-mail `basrhicham@gmail.com`, LinkedIn, GitHub, localisation, disponibilité | Page Contact, footer, métadonnées | Publiées | Téléphone présent dans le CV PDF mais **non affiché** sur les pages (minimisation) |

### Fichiers sensibles identifiés — exclus du site

Sans jamais recopier leur contenu : `ecu-master-lab/tous les liens.docx` (chaîne PostgreSQL + accès), fichiers `.env`, `.env.local`, `.env.prod.tmp`, `.env.production` de plusieurs projets, `student up/backups/admin-password-2026-10-28.txt`, journaux et bases locales. Aucun secret, aucune donnée client, aucun code propriétaire n’a été copié dans le portfolio.

---

## 3. Contrôles en ligne du 15 décembre 2026

| URL | Résultat | Décision |
|---|---|---|
| `https://student-up-pied.vercel.app/` | HTTP 200 ; `/api/health` → `status=ok`, `db=ok`, `dbTls=verified`, `email=ok` | **En production** |
| `https://github.com/zakarooo/student-up-showcase` | HTTP 200 | Source publique liée |
| `https://droitsejour.vercel.app/` | HTTP 200 | **En production** |
| `https://ecu-master-lab.vercel.app/` | HTTP 200 | **Démonstrateur en ligne** ; backend santé 404 |
| `https://immobilier-eco-report.vercel.app/` | HTTP 200 | **Démonstrateur open source en ligne** |
| `https://github.com/zakarooo/Ecu-Master-Lab` | HTTP 200, licence MIT | Dépôt public lié |
| `https://github.com/zakarooo/mihob` | HTTP 200 | Dépôt public lié ; export statique local servi et capturé |
| `https://meteo-orpin.vercel.app/` | HTTP 200 ; 8 routes API validées (400/404/429/502/504), 124 tests, CI verte, fond de carte Esri (contrôle du 29/12/2026) | **En production** — intégré au portfolio le 27/12/2026 (renommé « Météo Orpin ») ; fiche actualisée le 29/12/2026 (API-first, multi-modèles, qualité de l’air, ensemble, alertes NWS) |
| `https://www.kschauffureprive.fr/` | HTTP → page « Parked Domain » Hostinger ; HTTPS en erreur TLS | **Écarté** |
| `https://www.linkedin.com/in/basr-hicham` | HEAD 405 (comportement anti-bot de LinkedIn) | Conservé depuis le CV v5 |
| `https://github.com/zakarooo` | HTTP 200 | Profil lié |

---

## 4. Incohérences détectées et arbitrages

| Sujet | Constat | Arbitrage portfolio |
|---|---|---|
| Ancien site vs réalité | « 100+ produits livrés », « 6 plateformes en production », projets et films non sourcés, dates 2003/2008/2015/2020 | Ancien contenu remplacé ; seuls les projets du corpus sont présentés |
| Parcours | L’ancien site indiquait « Design web EURO.DK 2002 », « MAMDA avant 2002 » | CV v5 : MAMDA/MCMA **1997–1998** ; EURO.DK **infographiste 2002–2016** ; Zak Prod **mai 2010 – aujourd’hui** ; indépendant **déc. 2025 – aujourd’hui** ; PGIE **1995–1997** |
| Nombre d’applications en ligne | CV v5 : « trois applications en ligne » ; 4 sites répondent 200 (dont 2 démonstrateurs) | Pas de compteur global ambigu ; statuts vérifiés : 2 productions, 2 démonstrateurs, 3 prototypes |
| Student Up — volume | CV/étude de cas : 71 128 lignes, 201 fichiers de test ; relevé local 15/12 : 61 576 lignes `src` (hors tests), 196 fichiers de test, docs 20/11 : 1 528 cas / 195 fichiers | Site : 1 500+ tests ; 71 128 lignes et 201 fichiers présentés comme **chiffres de l’étude de cas publique (déc. 2026)**, avec note sur le relevé local |
| Student Up — CI | Docs : CI GitHub à l’arrêt depuis le 17/11/2026 (facturation) | Mentionné dans les limites de la fiche |
| Smart Bien Maroc — MCP | README : 9 outils ; code : **8** outils enregistrés | Fiche : 8 outils, incohérence explicitée dans les limites |
| ECU Master Lab | Landing : 10K+ fichiers, 98 %, 45 s ; backend health 404 | Statut démonstrateur ; chiffres marketing non repris ; visuel blueprint à la place de la capture |
| DroitSéjour | README obsolète ; QA interne 8,4/10 ; health 404 | Fiche fondée sur le code, les rapports QA et le site public ; auto-évaluation présentée comme rapport interne daté |
| Immobilier Éco-Report | Landing « données certifiées », « PDF officiel » ; README : outil pédagogique, pas de certification | Fiche : démonstrateur open source ; limites explicitées |
| Vision Field Control | Aucune source technique locale ; nom générique | Prototype déclaratif, non publié, **avertissement explicite d’absence d’affiliation avec une entreprise ou une marque existante** |
| Audiovisuel | Aucune archive de films, clips, publicités ou photographies dans le corpus ; le film Student Up a été remplacé par le reportage Le Métropolis fourni par le propriétaire | Page audiovisuelle fondée sur le reportage terrain (Google Drive) + fiche technique + savoir-faire du CV ; archives historiques annoncées « sur demande », sans inventer de galerie |
| Photographie professionnelle | Aucun portrait professionnel identifiable dans le corpus | Pas de fausse photo ; identité typographique et monogramme HB |
| Contact | E-mail et mobile dans le CV ; LinkedIn sans `www` dans le CV | E-mail, LinkedIn, GitHub, localisation, disponibilité affichés ; mobile non affiché sur les pages (présent dans le CV PDF) |
| Secrets | Plusieurs fichiers de credentials dans les dossiers projets | Aucun repris ; recommandation de rotation des secrets exposés dans les documents sources |

---

## 5. Base documentaire fiable retenue

- **Identité :** Basr Hicham — AI Product Builder, concepteur de solutions IA, Paris / Île-de-France, disponible à partir de février 2027, français natif, anglais B1.
- **Parcours :** PGIE 1995–1997 ; MAMDA/MCMA 1997–1998 ; EURO.DK 2002–2016 ; Zak Prod depuis mai 2010 ; indépendant IA & full-stack depuis décembre 2025.
- **Projets :** Student Up (production), DroitSéjour (production), Météo Orpin (production, application et dépôt publics — ajouté le 27 décembre 2026), ECU Master Lab (démonstrateur), Immobilier Éco-Report (démonstrateur open source), Smart Bien Maroc (prototype pilote), MIHOB (prototype PWA/Tauri), Vision Field Control (prototype déclaratif non publié).
- **Preuves :** health check Student Up, étude de cas publique, 1 500+ tests Student Up, 56/56 tests DroitSéjour, 159 tests backend Éco-Report, 124 tests et CI verte Météo Orpin, 8 outils MCP Smart Bien, licences MIT ECU, dépôts GitHub publics, captures datées, reportage terrain Résidence Le Métropolis (Google Drive).
- **Certifications :** quatre certifications Google AI (déclarées au CV v5, sans date).
- **À compléter par le propriétaire :** clé Resend et adresse d’expédition pour l’envoi e-mail automatique du formulaire ; archives audiovisuelles historiques ; capture ou dépôt du prototype Vision Field Control si sa publication est souhaitée ; décision sur l’affichage du mobile ; URL de domaine définitive.

---

## 6. Conclusion d’audit

Le corpus permet de construire un portfolio crédible, différenciant et honnête autour d’une promesse vérifiable : **concevoir des produits IA dont la vérité métier est contrôlée et dont le stade réel est explicite**. Les éléments qui ne pouvaient pas être prouvés ont été soit écartés, soit requalifiés en prototypes ou en déclarations sourcées, soit signalés comme limites.

---

## 7. Addendum — demandes du propriétaire en date du 15 décembre 2026 (soir)

1. **Retrait de la disponibilité et de la localisation :** les mentions « Disponible à partir de février 2027 » et « Paris / Île-de-France » ont été retirées de toutes les pages, métadonnées, JSON-LD et de l’image Open Graph. Les champs `location`, `mobility`, `availability` ont été supprimés du contenu ; la page Contact n’affiche plus que les langues et le canal de réponse.
2. **Remplacement du CV :** le CV v5 téléchargeable a été remplacé par l’**ancien CV** fourni dans `DOSSIE PHOTO CV/cv python.odt`. Le fichier source est en réalité un script Python (non un ODT mis en page) contenant les sections de l’ancien CV ; le PDF A4 d’une page a été régénéré à l’identique, sans la ligne de localisation « Île-de-France, France ».
   - Différences assumées avec la frise du site (conservée telle quelle) : ancien CV EURO.DK **2002–2008** vs site **2002–2016** ; Bac+2 **1996** vs PGIE **1995–1997** ; langues **Français, Arabe, Anglais B1** vs site **Français natif, Anglais B1**.
3. **Logo photo :** le monogramme « HB » est remplacé par la photo professionnelle du dossier `DOSSIE PHOTO CV` (recadrée au carré) dans la navbar, le menu mobile, le footer, le favicon (`/icon.png`) et l’image Open Graph. Le dossier source `DOSSIE PHOTO CV/` reste intact et est ignoré par Git.
4. **Contrôles :** 21/21 tests unitaires (dont un test vérifiant l’absence des mentions retirées et la présence des nouveaux médias), build 19 pages/ressources, axe-core 0 violation sur les pages contrôlées.
