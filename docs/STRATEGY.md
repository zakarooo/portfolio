# Stratégie du portfolio — Basr Hicham

**Date :** 15 décembre 2026  
**Positionnement :** AI Product Builder | Concepteur de solutions IA  
**Promesse :** « De l’idée à la production : je transforme les possibilités de l’intelligence artificielle en applications concrètes et opérationnelles. »

---

## 1. Diagnostic de positionnement

### Ce que dit le corpus
- Basr Hicham combine trois histoires professionnelles complémentaires : logiciels de gestion (1997–1998), image et production audiovisuelle (Zak Prod depuis 2010, EURO.DK 2002–2016), conception et développement de produits IA / full-stack (depuis décembre 2025).
- Les réalisations les plus solides ne sont pas des démonstrations de « prompt » : ce sont des **produits ou prototypes architecturés**, avec une attention forte portée à la vérité métier côté serveur, aux tests, à la sécurité et à la documentation.
- Student Up est la preuve centrale : un agent Mastra (Milo) dont les réponses sont contrôlées par un outil serveur, un moteur déterministe de 156 compétences, plus de 1 500 tests, une AIPD et un déploiement public.
- DroitSéjour démontre la capacité à livrer un SaaS multi-pays, multilingue (arabe RTL inclus), avec RAG et contraintes de conformité.
- Éco-Report, Smart Bien Maroc, ECU Master Lab et MIHOB élargissent la démonstration : open data/GIS, MCP, signature cryptographique, moteur d’analyse spécialisé, local-first.

### Le créneau à occuper
> **Le concepteur de produits IA qui part du besoin métier, borne les agents, prouve ce qui fonctionne et dit clairement ce qui reste au stade de prototype.**

Différenciateurs :
1. **Preuve plutôt que promesse** : chaque fiche projet expose résultats vérifiables, architecture, arbitrages et limites.
2. **Double culture image + ingénierie** : le cadrage, le récit et la direction artistique deviennent des compétences produit.
3. **Honnêteté sur la maturité** : production ≠ démonstrateur ≠ prototype, sans confusion.
4. **Gouvernance IA concrète** : « le modèle propose, le serveur décide », outils typés, données minimales, budget, journalisation.

---

## 2. Publics et besoins

| Public | Ce qu’il cherche | Réponse du site |
|---|---|---|
| Recruteur / RH technique | Un titre clair, un parcours lisible, des compétences datées, un CV, une disponibilité | Hero, page À propos, timeline, carte « En bref », CV téléchargeable, page Contact |
| CTO / Lead engineer / directeur technique | Des preuves d’architecture, de tests, de sécurité et de capacité à trancher | Fiches projets détaillées (architecture, défis, résultats, limites), page Méthode, page Compétences |
| Dirigeant de PME / porteur de projet | La capacité à partir d’un besoin et à livrer un produit utilisable | Accueil orienté résultats, fiches Student Up et DroitSéjour, méthode en 8 étapes, contact |
| Partenaire / écosystème IA | Une compréhension réelle des agents, du RAG, de MCP et des garde-fous | Compétences IA & agents, projet Smart Bien Maroc (MCP), Student Up, DroitSéjour |
| Client audiovisuel / créatif | Une crédibilité image, récit et production | Page Audiovisuel, film Student Up, passerelle « du plateau au produit » |

---

## 3. Message et narration

### Message central
**« Des produits IA réels, à leur stade réel. »**

### Trame narrative du site
1. **Accueil — la promesse et la règle d’architecture.** Hero typographique, nom, positionnement, carte `system.map` (« Le modèle propose. Le serveur décide. »), CTA projets + CV + LinkedIn.
2. **Positionnement — la méthode de pensée.** Ce que je construis : concevoir, construire, prouver.
3. **Preuves — les repères chiffrés.** 156 compétences moteur, 1 500+ tests automatisés, 4 langues RTL, 2010 image & récit.
4. **Projets — la démonstration.** Student Up en grand, puis DroitSéjour et Éco-Report, lien vers les 7 fiches.
5. **Image & récit — la signature.** Film Student Up et passerelle vers l’audiovisuel.
6. **Méthode — la réassurance.** Huit étapes, développement assisté par agents sous contrôle humain.
7. **Contact — l’action.** E-mail direct, LinkedIn, GitHub, CV, formulaire.

### Ton
- Français professionnel, précis, sans superlatifs gratuits.
- Phrases courtes, verbes d’action, vocabulaire technique exact.
- Aucune promesse d’embauche, de résultat commercial ou de performance non mesurée.
- Les limites sont formulées comme des marques de rigueur, pas comme des excuses.

---

## 4. Architecture de l’information

| Route | Page | Rôle | Objectif principal |
|---|---|---|---|
| `/` | Accueil | Vitrine, promesse, preuves, projets phares, CTA | Convaincre en moins de 30 secondes |
| `/a-propos` | À propos | Récit, convictions, timeline 1995–2026, formation, certifications, rôles cibles | Donner de l’épaisseur et de la cohérence au parcours |
| `/competences` | Compétences | 7 domaines, exemples concrets par domaine, stack transverse | Prouver les compétences sans pourcentages arbitraires |
| `/projets` | Projets | Liste filtrable par statut (production / démonstrateur / prototype) | Donner une vue d’ensemble honnête |
| `/projets/[slug]` | Fiche projet (×7) | Contexte, objectif, solution, fonctionnalités, architecture, défis, résultats, limites, liens | Servir de support d’entretien et de preuve technique |
| `/audiovisuel` | Audiovisuel | Reportage terrain « Résidence Le Métropolis : l’habitat inclusif à Chessy » (Google Drive), 4 chapitres, performance production, compétences techniques, passerelle image → produit, archives sur demande | Valoriser la double compétence et l’agilité terrain |
| `/methode` | Méthode | 8 étapes avec livrables et preuves, 4 règles de gouvernance des agents | Rassurer sur la fiabilité et la traçabilité |
| `/contact` | Contact | Coordonnées validées, CV, formulaire avec repli e-mail | Convertir sans friction |
| `/api/contact` | Route API | Validation, anti-spam, rate limiting, envoi Resend ou repli mailto | Sécuriser et rendre le contact fiable |
| `/sitemap.xml`, `/robots.txt` | SEO technique | Indexation | Visibilité |
| `/icon.png`, `/og-image.png` | Identité | Favicon (photo de profil) et partage social | Cohérence de marque |

### Fiches projets et statuts

| Projet | Statut affiché | Niveau de preuve |
|---|---|---|
| Student Up | En production | Site 200 + health check OK + étude de cas publique |
| DroitSéjour | En production | Site 200 + QA interne + code et 15 specs E2E |
| Météo Orpin | En production | Application Vercel 200 + dépôt public + 8 routes API + CI verte (124 tests) |
| ECU Master Lab | Démonstrateur en ligne | Frontend 200 + dépôt MIT ; backend santé 404 |
| Immobilier Éco-Report | Démonstrateur en ligne | Landing 200 + 159 tests backend + CI |
| Smart Bien Maroc | Prototype | Audit interne 12/08/2026 ; local, non déployé |
| MIHOB | Prototype | Export local servi + dépôt public ; pas de SaaS |
| Vision Field Control | Prototype | Déclaration CV v5 uniquement ; non publié |

---

## 5. Stratégie de contenu et gouvernance éditoriale

### Règles
1. **Traçabilité :** chaque fait chiffré est rattaché à une source datée (document, dépôt, contrôle en ligne) ou présenté comme déclaratif.
2. **Statut explicite :** aucun prototype n’est appelé « produit » ou « en production ».
3. **Minimisation :** pas de téléphone sur les pages, pas de secrets, pas de captures internes, pas de données de clients ; le mobile reste uniquement dans le CV PDF.
4. **Séparation des responsabilités :** les affiliations ne sont jamais suggérées. Vision Field Control est accompagné d’un avertissement explicite.
5. **Fraîcheur :** les chiffres temporels sont datés (« contrôle du 15 décembre 2026 », « étude de cas publique, décembre 2026 »). Une revue trimestrielle est recommandée.
6. **Droits :** captures de sites réalisées pour le portfolio à partir des interfaces publiques du propriétaire ; film Student Up issu du dossier source ; polices Geist et Instrument Serif sous licence OFL.

### Contenus volontairement écartés
- Anciens projets fictifs ou non sourcés de l’ancien site.
- Chiffres marketing ECU non prouvés (« 10K+ », « 98 % », « 45 s »), « données certifiées » / « PDF officiel » d’Éco-Report.
- K.S. Chauffeur Privé (domaine parqué), Data Sense Pro (hors positionnement CV v5).
- Atelier Print IA (déclaré seulement dans le CV v1, sans corpus).
- Toute archive audiovisuelle non disponible, toute photo professionnelle inventée.

### Mise à jour
- **Contenu structuré :** `src/content/fr/` (`site.ts`, `profile.ts`, `projects.ts`, `skills.ts`, `method.ts`, `audiovisual.ts`, `pages.ts`). Les composants ne contiennent pas de texte métier.
- **Ajout d’un projet :** ajouter une entrée dans `projects.ts` (données + `blueprint` ou `visual.src`), placer l’éventuelle image dans `public/images/projects/`, les tests d’intégrité vérifient automatiquement l’existence des médias.
- **Ajout de l’anglais :** dupliquer `src/content/fr/` en `src/content/en/`, enregistrer le dictionnaire dans `src/content/index.ts`, exposer les routes `/en` avec les mêmes composants et ajouter les alternances `hreflang`.

---

## 6. Stratégie SEO

### Expressions cibles
- **Primaires :** AI Product Builder, Concepteur de solutions IA, AI Agent Developer, Développeur d’applications IA, Agents intelligents, Automatisation IA.
- **Secondaires :** Développement Full-Stack, Solutions numériques, Production d’applications IA, Mastra, MCP, RAG, Next.js, PostgreSQL / Neon, portfolio AI Product Builder.
- **Longue traîne appuyée par les fiches :** « tuteur IA vérifié par le serveur », « RAG juridique multilingue », « serveur MCP immobilier », « analyse ECU IA », « projet Mastra Next.js ».

### Métadonnées
- **Titre global :** `Basr Hicham — AI Product Builder | Concepteur de solutions IA`
- **Description :** « Basr Hicham, AI Product Builder : conception et développement d’applications IA, d’agents intelligents et de produits full-stack, de l’idée à la mise en production. »
- **Template de titres :** `%s · Basr Hicham`, avec titres spécifiques par page et par projet.
- **Open Graph / Twitter :** image 1200×630 `public/og-image.png`, `fr_FR`, carte grand format.
- **Canonical :** chaque page déclare son URL relative via `metadataBase` (`NEXT_PUBLIC_SITE_URL`).
- **Données structurées :** `Person` (nom, métier, localisation, compétences, langues, certifications, profils) et `WebSite`.
- **Structure de titres :** un seul `h1` par page, hiérarchie `h2` / `h3` / `h4` cohérente.
- **URLs :** propres, en français, sans paramètres ni identifiants techniques.
- **Sitemap / robots :** générés dynamiquement (`src/app/sitemap.ts`, `src/app/robots.ts`) ; `/api/` exclu de l’indexation.

### Technique
- Rendu statique (SSG) pour les 7 fiches et toutes les pages de contenu ; HTML complet sans dépendre de JavaScript pour le contenu (les révélations au scroll sont doublées d’un fallback `noscript`).
- Polices auto-hébergées, formats d’image AVIF/WebP, dimensions explicites, `priority` maîtrisé.
- Site sans cookie publicitaire ni traceur analytique.
- Sécurité : CSP, HSTS, `nosniff`, `DENY`, `Permissions-Policy`, `same-origin` ; en-têtes configurables dans `next.config.mjs`.

---

## 7. Stratégie de conversion

| Étape | Dispositif |
|---|---|
| Attirer | SEO, LinkedIn, GitHub, étude de cas publique Student Up |
| Intéresser | Hero clair, carte d’architecture, chiffres sourcés |
| Convaincre | Fiches projets fouillées, limites assumées, méthode, CV |
| Convertir | CTA répétés « Voir les projets », « Télécharger le CV », « Me contacter » |
| Rassurer | Coordonnées vérifiées, disponibilité, réponse directe, aucune promesse excessive |

### Indicateurs à suivre (si une analytique sans cookie est ajoutée plus tard)
- Taux de clic vers les fiches projets et vers le CV.
- Temps passé sur Student Up / DroitSéjour et taux de scroll.
- Soumissions du formulaire et part de repli mailto.
- Requêtes organiques sur les expressions cibles.

---

## 8. Risques et parades

| Risque | Parade |
|---|---|
| Sur-promesse perçue | Statuts et limites visibles sur chaque carte et fiche |
| Formulaire non délivré | Repli mailto prérempli systématique ; Resend recommandé en production |
| Chiffres perçus comme datés | Dates de contrôle et de source systématiques ; revue trimestrielle |
| Confusion Vision Field Control / marque existante | Avertissement d’absence d’affiliation répété (limites + encart dédié) |
| Absence de photo / d’archives audiovisuelles | Identité typographique assumée, film réel, archives annoncées sur demande |
| Dépendance à un domaine inconnu | `NEXT_PUBLIC_SITE_URL` obligatoire au déploiement |
