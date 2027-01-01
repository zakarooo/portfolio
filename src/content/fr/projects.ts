import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "student-up",
    name: "Student Up",
    category: "EdTech · Agents IA",
    year: "2026",
    period: "2025 — 2026",
    status: "production",
    statusLabel: "En production",
    maturity: "Produit en production — déploiement public, pilote pédagogique encadré",
    tagline: "Les maths deviennent une aventure. La vérité, elle, reste côté serveur.",
    summary:
      "Plateforme éducative de mathématiques du CP à la 3e : moteur déterministe, tuteur IA Mastra dont les réponses sont vérifiées par le serveur, parcours adaptatif et espaces parent / enseignant.",
    seoDescription:
      "Student Up : plateforme de maths du CP à la 3e avec moteur déterministe, tuteur IA Mastra vérifié côté serveur et parcours adaptatif.",
    role: "Conception produit, architecture, développement full-stack, agents IA, qualité et mise en production",
    featured: true,
    visual: {
      src: "/images/projects/student-up.webp",
      alt: "Capture de la page d’accueil publique de Student Up",
      caption: "Page d’accueil publique de Student Up — capture du 15 décembre 2026.",
    },
    links: [
      { label: "Voir le site en production", href: "https://student-up-pied.vercel.app/", kind: "live" },
      { label: "Étude de cas publique", href: "https://github.com/zakarooo/student-up-showcase", kind: "case-study" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Mastra", "Vercel AI SDK", "PostgreSQL / Neon", "Drizzle ORM", "Stripe", "Vercel"],
    context: [
      "Un exercice de mathématiques corrigé par un LLM peut être faux sans que l’élève puisse s’en apercevoir. Pour une plateforme destinée à des enfants du CP à la 3e, la confiance dans le modèle n’est pas une option : la correction, les récompenses et la progression doivent reposer sur des règles vérifiables.",
      "Student Up devait donc réconcilier deux exigences difficiles à tenir ensemble : un accompagnement IA souple et bienveillant, et une vérité pédagogique calculée côté serveur, sur des données de mineurs fortement protégées.",
    ],
    objective:
      "Concevoir une plateforme d’apprentissage adaptative où l’IA aide sans jamais détenir la vérité, avec un moteur mathématique déterministe, un tuteur contraint par des outils serveur et une exploitation maîtrisée du coût des modèles.",
    solution: [
      "Le cœur du produit est un moteur déterministe de 156 compétences et 156 générateurs d’exercices, complété par un Quality Gate qui vérifie la validité mathématique et la pertinence pédagogique. Les exercices ne sont acceptés que si le moteur les certifie.",
      "Milo, le tuteur socratique, est un agent Mastra orchestré avec le Vercel AI SDK. Il ne reçoit jamais la réponse attendue : il appelle un outil serveur checkAnswer qui calcule le verdict et les XP. Le modèle commente ensuite ce verdict sans pouvoir le contredire. Autour de cela : maîtrise adaptative, recommandation de la prochaine notion, espaces parent et enseignant, paiement Stripe, e-mails Resend et sauvegardes chiffrées.",
    ],
    features: [
      {
        title: "Moteur mathématique déterministe",
        description: "156 compétences et 156 générateurs, complétés par un Quality Gate de validation mathématique et pédagogique.",
      },
      {
        title: "Tuteur IA sous contrôle",
        description: "Milo (Mastra) appelle checkAnswer() côté serveur. Le modèle ne voit jamais la solution et ne recalcule jamais le verdict.",
      },
      {
        title: "Apprentissage adaptatif",
        description: "Maîtrise par notion, difficulté ajustée, prochaine notion recommandée et suivi des progrès.",
      },
      {
        title: "Espaces parent, enseignant et admin",
        description: "Comptes famille, profils enfants, suivi des compétences, revues pédagogiques et administration.",
      },
      {
        title: "Exploitation maîtrisée",
        description: "Budget LLM journalier persisté, rate limiting, repli entre modèles, cache, sauvegardes chiffrées AES-256-GCM vers R2.",
      },
    ],
    architectureIntro:
      "Une architecture en couches où l’IA est un composant remplaçable, pas le centre de gravité. Le schéma ci-dessous reprend les briques documentées dans l’étude de cas publique et les documents de projet.",
    architecture: [
      {
        label: "Interface",
        title: "Next.js 16 · React 19 · Tailwind CSS 4",
        items: ["App Router", "Game Hub élève", "Espaces parent / enseignant", "Administration"],
      },
      {
        label: "Agents",
        title: "Mastra · Vercel AI SDK · Groq / OpenRouter",
        items: ["Agent tuteur Milo", "Agent générateur de défis", "Outil serveur checkAnswer", "Mémoire par exercice"],
      },
      {
        label: "Domaine",
        title: "Moteur déterministe & Quality Gate",
        items: ["156 compétences", "156 générateurs", "Correction mathématique", "Maîtrise & recommandation"],
      },
      {
        label: "Données",
        title: "PostgreSQL / Neon · Drizzle ORM",
        items: ["Profils & tentatives", "Parcours d’apprentissage", "Mémoire Mastra", "Sauvegardes chiffrées R2"],
      },
      {
        label: "Exploitation",
        title: "Vercel · Stripe · Resend · CI",
        items: ["Déploiement continu", "Webhooks signés", "Budget LLM & rate limit", "Migrations versionnées"],
      },
    ],
    challenges: [
      {
        challenge: "Le LLM peut se tromper ou divulguer la réponse.",
        response:
          "Le verdict est calculé par un outil serveur déterministe. Le modèle ne reçoit jamais la solution ; son rôle est de commenter un résultat qu’il ne peut pas modifier.",
      },
      {
        challenge: "Un appel LLM en production a un coût variable.",
        response:
          "Budget journalier persisté en base, rate limiting, repli automatique vers des modèles gratuits OpenRouter, bibliothèque vérifiée et cache limitent les appels.",
      },
      {
        challenge: "Les données d’enfants imposent un haut niveau de protection.",
        response:
          "AIPD rédigée, politique de rétention, cookies HttpOnly, tokenVersion, MFA admin, CSP par nonce et sauvegardes chiffrées AES-256-GCM avec copie hors-site.",
      },
      {
        challenge: "La qualité pédagogique ne se réduit pas à une réponse juste.",
        response:
          "Quality Gate combinant validation mathématique et Pedagogical Fit ; les revues enseignantes sont suivies séparément des validations techniques.",
      },
    ],
    metrics: [
      { value: "156", label: "compétences & générateurs", note: "Moteur déterministe documenté" },
      { value: "1 500+", label: "tests automatisés", note: "Unitaires et intégration — base PostgreSQL 16 éphémère" },
      { value: "71 128", label: "lignes de code", note: "Étude de cas publique, décembre 2026" },
      { value: "201", label: "fichiers de test", note: "Étude de cas publique ; relevé local de décembre : ~195" },
    ],
    verification:
      "Contrôle du 15 décembre 2026 : le site répond en HTTP 200 et /api/health renvoie status=ok, db=ok, dbTls=verified. L’étude de cas publique documente l’architecture, les garanties et les chiffres de mesure.",
    limits: [
      "Le parcours élève n’est pas encore 100 % déterministe : le LLM génère d’abord, le moteur certifie et remplace en cas d’échec. La bascule complète reste une décision ouverte.",
      "La validation pédagogique est un chantier : 7 compétences validées sur 156 et objectif de 30 revues enseignantes. Les validations administratives ne valent pas validation pédagogique.",
      "La CI GitHub était à l’arrêt depuis le 17 novembre 2026 (facturation) ; les derniers tests complets ont été exécutés localement sur une base jetable.",
      "Quelques limites de programme subsistent en 4e / 3e (fractions, relatifs) et le référentiel externe n’était pas encore vérifié.",
      "Le code source est privé en raison des données de mineurs. Seule l’étude de cas publique est accessible.",
    ],
  },
  {
    slug: "droitsejour",
    name: "DroitSéjour",
    category: "SaaS · RAG juridique",
    year: "2026",
    period: "2026",
    status: "production",
    statusLabel: "En production",
    maturity: "Produit en production — site public, authentification, paiement et parcours testés",
    tagline: "Un parcours guidé pour structurer un dossier de séjour, en quatre langues et trois pays.",
    summary:
      "Plateforme d’aide aux démarches de séjour en France, Espagne et Italie : dossier guidé, analyse IA nourrie par un RAG juridique, courriers, checklist et rapport PDF — arabe RTL inclus.",
    role: "Conception, développement full-stack, IA, internationalisation, qualité et sécurité",
    featured: true,
    visual: {
      src: "/images/projects/droitsejour.webp",
      alt: "Capture de la page d’accueil publique de DroitSéjour",
      caption: "Page d’accueil publique de DroitSéjour — capture du 15 décembre 2026.",
    },
    links: [{ label: "Voir le site en production", href: "https://droitsejour.vercel.app/", kind: "live" }],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "NextAuth", "Drizzle ORM", "PostgreSQL / Neon", "Mistral AI", "Lemon Squeezy", "Vercel"],
    context: [
      "Les démarches de séjour cumulent des pièces, des délais et des règles qui varient selon le pays et la situation personnelle. Les personnes concernées ne savent pas toujours quelles démarches engager, quelles preuves préparer ni comment formuler un courrier.",
      "DroitSéjour devait transformer cette complexité en un parcours lisible, sans franchir la ligne rouge : un outil d’information et d’aide à la préparation ne remplace pas un avocat.",
    ],
    objective:
      "Guider l’utilisateur de la description de sa situation jusqu’à un dossier structuré — analyse, recommandations, courriers, checklist et PDF — avec une IA utile même lorsque le fournisseur de modèle est indisponible.",
    solution: [
      "Un assistant par étapes collecte la situation personnelle, administrative et familiale. L’analyse s’appuie sur un pipeline RAG : les articles juridiques sont vectorisés avec les embeddings Mistral, complétés par une consultation de sources publiques en ligne. Si l’API IA échoue, un moteur local de repli prend le relais.",
      "Le produit gère l’authentification et la propriété des dossiers, un espace administrateur, le paiement Lemon Squeezy, deux thèmes, le multilingue FR / IT / ES / AR avec RTL et la génération de PDF — y compris en arabe, avec une police Amiri embarquée et un façonnement bidi écrit en TypeScript.",
    ],
    features: [
      {
        title: "Dossier guidé multi-étapes",
        description: "Situation personnelle, administrative, familiale, historique, documents, mémo, analyse, courriers, checklist et PDF.",
      },
      {
        title: "Analyse IA + RAG juridique",
        description: "Embeddings Mistral, consultation de sources publiques et repli déterministe si le fournisseur est indisponible.",
      },
      {
        title: "Trois pays, quatre langues",
        description: "France, Espagne, Italie. Interface FR / IT / ES / AR, parité stricte de 511 clés par langue et RTL serveur + client.",
      },
      {
        title: "PDF arabe natif",
        description: "Police Amiri embarquée, shaping Unicode et bidi en TypeScript pur, sans dépendance ajoutée.",
      },
      {
        title: "Comptes, rôles et paiement",
        description: "NextAuth, dossiers liés au propriétaire, espace admin, paiement Lemon Squeezy et webhook signé.",
      },
    ],
    architectureIntro:
      "Le pipeline applicatif complet, du formulaire à la génération PDF, avec une attention particulière portée à l’isolation des dossiers et à la continuité de service.",
    architecture: [
      {
        label: "Interface",
        title: "Next.js 16 · React 19 · Tailwind CSS 4",
        items: ["Wizard multi-étapes", "shadcn/ui", "React Hook Form + Zod", "RTL arabe"],
      },
      {
        label: "Application",
        title: "App Router · NextAuth · API routes",
        items: ["Dossiers & propriété", "Admin", "Paiement Lemon Squeezy", "Rate limiting & CSRF"],
      },
      {
        label: "IA",
        title: "RAG juridique · Mistral · repli local",
        items: ["Embeddings mistral-embed", "Recherche de similarité", "Sources en ligne", "Analyse locale de secours"],
      },
      {
        label: "Données & documents",
        title: "Drizzle ORM · SQLite / PostgreSQL · jsPDF",
        items: ["Dossiers & utilisateurs", "Articles & vecteurs", "Uploads", "PDF + Amiri / bidi"],
      },
      {
        label: "Déploiement",
        title: "Vercel · Neon · Docker Compose",
        items: ["Production Vercel + Neon", "Dockerfile & compose", "Vitest", "Playwright"],
      },
    ],
    challenges: [
      {
        challenge: "L’arabe s’affichait en caractères corrompus dans les PDF.",
        response:
          "jsPDF et les polices WinAnsi ne peuvent pas encoder l’arabe. Intégration d’Amiri en police embarquée et écriture d’un shaping et d’un bidi en TypeScript pur ; 20 tests dédiés couvrent le rendu et le repli sans crash.",
      },
      {
        challenge: "Une panne du fournisseur IA ne doit pas bloquer l’utilisateur.",
        response:
          "Le pipeline RAG est doublé d’un moteur d’analyse local déterministe. L’indisponibilité du modèle dégrade la personnalisation, pas le parcours.",
      },
      {
        challenge: "Les dossiers contiennent des données intimes.",
        response:
          "Contrôle de propriété systématique côté serveur (401 / 404), protection CSRF same-origin, rate limiting par utilisateur sur les routes IA et l’upload, correction des failles IDOR identifiées en audit.",
      },
      {
        challenge: "Le RTL et la langue provoquaient des écarts d’hydratation.",
        response:
          "Lecture de la langue et du pays depuis un cookie au rendu serveur et synchronisation client via useSyncExternalStore ; tests E2E dédiés au RTL et à l’hydratation.",
      },
    ],
    metrics: [
      { value: "56/56", label: "tests unitaires", note: "Vitest — rapport QA interne du 5 août 2026" },
      { value: "4", label: "langues, RTL inclus", note: "FR, IT, ES, AR — 511 clés par langue" },
      { value: "3", label: "pays couverts", note: "France, Espagne, Italie" },
      { value: "15", label: "suites E2E Playwright", note: "Parcours, sécurité, paiement, i18n, accès" },
    ],
    verification:
      "Contrôle du 15 décembre 2026 : https://droitsejour.vercel.app répond en HTTP 200. Le rapport QA interne du 5 août 2026 synthétise les validations ( qualité 8, sécurité 8, UX 8, i18n 9, global 8,4 / 10 ) et documente les correctifs.",
    limits: [
      "DroitSéjour est un outil d’aide informative : il ne remplace ni un avocat ni un professionnel qualifié. Cet avertissement est affiché dans le produit.",
      "L’OCR est présent dans l’architecture mais inutilisé ; l’extraction automatique complète des documents n’est pas revendiquée.",
      "La migration du middleware Next.js vers proxy et le nettoyage de warnings ESLint préexistants restent des chantiers d’entretien.",
      "Le contrôle d’audit n’a pas pu interroger de route /api/health (404) ; la vérification repose sur le site public et les rapports de tests du dépôt.",
    ],
  },
  {
    slug: "meteo-orpin",
    name: "Météo Orpin",
    category: "Data Science · Météorologie",
    year: "2026",
    period: "2026",
    status: "production",
    statusLabel: "En production",
    maturity: "Application en production — déploiement public Vercel, 8 routes API validées, 124 tests automatisés et CI verte",
    tagline: "Un poste d’analyse météorologique qui dit aussi ce qu’il ne fait pas.",
    summary:
      "Poste d’analyse météorologique en thème sombre : séries historiques Open-Meteo, statistiques descriptives, comparaison de 4 modèles et évaluation des prévisions passées, qualité de l’air, dispersion d’ensemble, alertes officielles NWS, cartographie et exports HTML / CSV.",
    role: "Conception produit, architecture, développement full-stack, audit qualité et mise en production",
    featured: false,
    visual: {
      src: "/images/projects/meteo-orpin.webp",
      alt: "Capture de la vue d’ensemble de Météo Orpin : thème sombre, navigation latérale et huit indicateurs météorologiques",
      caption: "Vue d’ensemble — Antananarivo, capture de l’application en production le 27 décembre 2026.",
    },
    links: [
      { label: "Voir l’application en production", href: "https://meteo-orpin.vercel.app/", kind: "live" },
      { label: "Code source (GitHub)", href: "https://github.com/zakarooo/meteo", kind: "code" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Recharts", "Leaflet", "Zod", "Open-Meteo", "NWS (NOAA)", "Vitest", "GitHub Actions", "Vercel"],
    context: [
      "Un analyste, un ingénieur environnemental ou un décideur a besoin de lire une série météorologique sans se demander si le graphique raconte la même chose que les données : unités, périodes, source, prévisions et limites doivent être explicites.",
      "Météo Orpin est parti d’un tableau de bord plus démonstratif que rigoureux. Un audit technique et produit a montré l’écart entre les promesses affichées — indice de confiance en pourcentage, fan chart non calibré, rapport mentionnant des méthodes inexistantes — et les calculs réels, purement descriptifs. Le projet a été reconstruit autour d’une règle simple : n’afficher que ce qui est mesuré.",
      "Une seconde étape, menée en audit API-first les 28 et 29 décembre 2026, a remplacé la confiance dans une source unique par des faits vérifiables : chaque prévision porte sa provenance, quatre modèles numériques sont comparés, les prévisions passées sont évaluées contre une référence explicite, et les briques ajoutées (qualité de l’air, ensemble, alertes) sont soit fournies par un tiers, soit signalées comme non disponibles — jamais inventées.",
    ],
    objective:
      "Transformer une vitrine de démonstration en véritable poste de travail météorologique : lisible en moins de cinq secondes, dense, honnête sur ses méthodes, avec des calculs testés, des API vérifiées et des exports réutilisables — sans inventer de valeur ni de méthode.",
    solution: [
      "Le front est un espace de travail en thème sombre à dix vues — vue d’ensemble, analyse, prévisions, modèles & évaluation, qualité de l’air, historique climatique, cartographie, anomalies, rapports, paramètres — et une barre supérieure qui situe en permanence la localisation, la période, la source, l’heure d’actualisation et l’état des données (« données périmées » après 2 h). Chaque variable a son propre graphique (jamais de superposition), avec unité, légende, infobulle, tableau accessible et, en option, tendance linéaire indexée, moyenne mobile et comparaison à la période précédente.",
      "Les statistiques sont calculées par des fonctions pures : moyenne, médiane, écart-type, variance, minimum, maximum, régression linéaire par moindres carrés avec R², moyenne mobile, seuils σ et complétude. Une valeur absente reste nulle (« — », « N/A ») au lieu d’être remplacée par zéro ; la tendance est calculée sur les positions temporelles réelles et les anomalies sont triées par priorité puis par date. Les prévisions à 10 jours sont celles d’Open-Meteo (`best_match`), reproduites telles quelles ; les écarts σ sont présentés comme des anomalies statistiques, jamais comme des alertes officielles.",
      "La vue « Modèles & évaluation » compare quatre modèles numériques sur 4 jours (ECMWF IFS, DWD ICON, NOAA GFS, Météo-France ARPEGE/AROME) — température, précipitations, vent, divergence inter-modèles par jour — puis évalue les prévisions passées J+1 à J+3 (Previous Runs API) contre la réanalyse ERA5 sur 7 jours : n, biais, MAE, RMSE par modèle et par échéance, avec export CSV. La divergence entre modèles décrit un désaccord, pas une erreur ; aucun classement n’est conclu sur 7 jours.",
      "Trois briques supplémentaires restent fidèles à la même règle : la qualité de l’air (Open-Meteo Air Quality / CAMS) affiche indices EAQI / US AQI et polluants tels que fournis, avec la mention « indicatif, sans valeur réglementaire » ; la dispersion d’ensemble présente 50 membres ECMWF IFS sous forme de quantiles empiriques p10 / p50 / p90 (aucun quantile sous 5 membres valides, aucune probabilité calibrée) ; les alertes officielles NWS (États-Unis uniquement) sont reproduites telles quelles et affichent explicitement « Hors couverture » ailleurs.",
      "Côté serveur, huit routes proxy valident leurs entrées et les réponses upstream avec Zod, encodent les URL avec URLSearchParams, mettent en cache les réponses (5 min à 24 h), limitent le débit (20 à 60 req/min) et propagent des erreurs explicites 400, 404, 429, 502 ou 504 ; une nouvelle tentative est faite sur erreur réseau, timeout ou 5xx. La date de fin d’archive est bornée à la date UTC courante pour les clients en avance sur UTC. Le rapport HTML exportable décrit la méthodologie réellement appliquée, sa provenance et ses limites ; les données journalières et les métriques d’évaluation sortent en CSV.",
    ],
    features: [
      {
        title: "Vue d’ensemble lisible en cinq secondes",
        description:
          "Température, ressenti, humidité, pression, vent avec direction et rafales, précipitations, UV et visibilité : valeur, unité et contexte. Une donnée absente affiche « — », jamais une valeur inventée.",
      },
      {
        title: "Analyse par variable, sans superposition",
        description:
          "Quatre graphiques dédiés avec unité, légende, infobulle et tableau de données accessible ; plages 24 h, 7 j, 30 j, 90 j et période complète ; comparaison à la période précédente.",
      },
      {
        title: "Statistiques descriptives, sans fausse prédiction",
        description:
          "Moyenne, médiane, σ, variance, min/max, régression linéaire (pente, R²) et moyenne mobile, chacun avec sa période. Les prévisions Open-Meteo sont reproduites telles quelles, sans bande d’incertitude inventée ; une série vide donne « — », jamais 0.",
      },
      {
        title: "Comparaison multi-modèles et évaluation vérifiable",
        description:
          "Quatre modèles sur 4 jours (température, pluie, vent) avec divergence par jour et métadonnées ; prévisions passées J+1 à J+3 évaluées contre la réanalyse ERA5 (n, biais, MAE, RMSE) sur 7 jours, export CSV des métriques.",
      },
      {
        title: "Qualité de l’air, ensemble, alertes officielles",
        description:
          "Indices EAQI / US AQI et polluants CAMS fournis tels quels (indicatifs, sans valeur réglementaire) ; dispersion des 50 membres ECMWF IFS (quantiles empiriques p10–p90, seuil de 5 membres) ; alertes NWS reproduites sans modification, États-Unis uniquement.",
      },
      {
        title: "Anomalies encadrées et expliquées",
        description:
          "Seuils k·σ (1,5 σ température et pluie, 2 σ vent) ; chaque ligne donne valeur observée, moyenne, seuil, écart et priorité ; la méthode, ses limites et la distinction avec une alerte officielle sont affichées.",
      },
      {
        title: "API durcies et testées",
        description:
          "Huit routes validées par Zod (entrées et réponses upstream), encodage URLSearchParams, cache (5 min à 24 h), rate limiting, nouvelle tentative et statuts explicites ; 124 tests Vitest (12 fichiers) dont 36 sur les routes.",
      },
      {
        title: "Rapports et exports vérifiables",
        description:
          "Rapport HTML (méthodologie, provenance, limites), CSV des données journalières et CSV des métriques d’évaluation ; préférences et analyses récentes conservées en localStorage.",
      },
    ],
    architectureIntro:
      "Un poste d’analyse se joue sur trois frontières : la validation des données qui entrent, la transparence des calculs et la lisibilité de ce qui sort. Les couches ci-dessous reprennent l’organisation réelle du dépôt public.",
    architecture: [
      {
        label: "Interface",
        title: "Next.js 16 · React 19 · Tailwind CSS 4",
        items: ["Espace de travail 10 vues", "Recharts + Leaflet chargés à la demande", "Tableaux accessibles", "Thème sombre unique"],
      },
      {
        label: "Application",
        title: "8 Route Handlers · Zod · Cache",
        items: ["geocoding, historical, forecast, models, verification, air-quality, ensemble, alerts", "Validation Zod des entrées et des réponses", "Cache 5 min à 24 h, rate limiting 20–60 req/min", "Nouvelle tentative, timeouts, erreurs 400 / 404 / 429 / 502 / 504"],
      },
      {
        label: "Domaine",
        title: "Statistiques descriptives et évaluation",
        items: ["Moyenne, médiane, σ, variance, tendance OLS indexée", "Moyenne mobile, seuils σ, complétude", "MAE, RMSE, biais contre la réanalyse ERA5", "Quantiles empiriques p10 / p50 / p90"],
      },
      {
        label: "Données",
        title: "Open-Meteo · NWS · sans clé API",
        items: ["Forecast multi-modèles, archive ERA5, previous-runs", "Ensemble ECMWF IFS, air-quality CAMS, géocodage", "Alertes NWS (États-Unis uniquement)", "localStorage (préférences, analyses récentes)"],
      },
      {
        label: "Qualité & exploitation",
        title: "Vitest · GitHub Actions · Docker · Vercel",
        items: ["124 tests unitaires et API (12 fichiers)", "npm audit : 0 vulnérabilité", "CI : typecheck, lint, test, build", "Image Docker standalone"],
      },
    ],
    challenges: [
      {
        challenge: "Un rapport affirmait des méthodes inexistantes (inférence bayésienne, validation croisée, corrélation spatiale).",
        response:
          "Audit complet, suppression des affirmations, réécriture du rapport et des textes pour ne décrire que ce qui est calculé. Des tests verrouillent l’absence de ces promesses et l’échappement HTML des données.",
      },
      {
        challenge: "Un indice de confiance en pourcentage et un fan chart non calibrés donnaient une fausse précision.",
        response:
          "L’indice est devenu la dispersion observée (σ), sans pourcentage ; la bande ±σ est limitée à l’historique et aucune incertitude n’est dessinée sur les prévisions.",
      },
      {
        challenge: "Les routes API renvoyaient HTTP 200 sur des entrées invalides et concaténaient l’URL upstream.",
        response:
          "Schémas Zod sur les entrées et sur les réponses upstream, URLSearchParams, timeouts, une nouvelle tentative et statuts 400 / 404 / 429 / 502 / 504 ; 36 tests de routes couvrent les cas nominaux, d’erreur et de charge utile invalide.",
      },
      {
        challenge: "Des heures locales Open-Meteo étaient interprétées dans le fuseau du navigateur, décalant jours et heures.",
        response:
          "Formatage « wall-clock » des chaînes de l’API, dates par défaut calculées en fuseau local et tests dédiés aux fuseaux décalés.",
      },
      {
        challenge: "Une prévision mono-source sans provenance, des KPI à 0 sur série vide et une tendance calculée sur des rangs compacts.",
        response:
          "Comparaison de 4 modèles et évaluation des prévisions passées contre la réanalyse ERA5 ; provenance (fournisseur, modèle, date) dans l’UI, le rapport et le CSV ; valeurs nulles de bout en bout, tendance sur positions réelles, anomalies triées par priorité puis date. En production, la date de fin d’archive est bornée à la date UTC courante pour les fuseaux en avance.",
      },
      {
        challenge: "Une divergence entre modèles ou une dispersion d’ensemble peut être lue à tort comme une erreur ou une probabilité.",
        response:
          "Séparation stricte : la divergence décrit un désaccord, l’erreur n’est mesurée que contre ERA5, les quantiles p10–p90 sont des quantiles empiriques des membres Open-Meteo (seuil de 5 membres valides) et aucun classement n’est conclu sur 7 jours. Les alertes NWS sont affichées telles quelles, avec « Hors couverture » hors États-Unis.",
      },
      {
        challenge: "Un premier front spectaculaire (landing 3D, scroll GSAP/Lenis) retardait l’information.",
        response:
          "Refonte complète en poste de travail dense ; la landing et les dépendances 3D / animation ont été retirées, les vues lourdes (graphiques, carte, modèles, qualité de l’air) sont chargées à la demande.",
      },
    ],
    metrics: [
      { value: "124", label: "tests automatisés", note: "Vitest, 12 fichiers : domaine, connecteurs, évaluation, rapport, fond de carte et 36 tests de routes API" },
      { value: "8", label: "routes API", note: "geocoding, historical, forecast, models, verification, air-quality, ensemble, alerts — validées Zod" },
      { value: "10", label: "vues d’analyse", note: "Vue d’ensemble, analyse, prévisions, modèles, qualité de l’air, historique, carte, anomalies, rapports, paramètres" },
      { value: "4", label: "modèles comparés", note: "ECMWF IFS, DWD ICON, NOAA GFS, Météo-France ARPEGE/AROME sur 4 jours ; évaluation vs réanalyse ERA5 sur 7 jours" },
    ],
    verification:
      "Contrôle du 29 décembre 2026 : https://meteo-orpin.vercel.app répond en HTTP 200 ; une latitude invalide renvoie 400, une ville inconnue 404, le healthcheck /api répond status=ok ; /api/weather/models renvoie 4 modèles, /api/weather/air-quality les indices CAMS, /api/weather/ensemble 50 membres ECMWF et /api/weather/alerts les alertes NWS (New York 200, Paris « hors couverture »). La carte utilise les tuiles Esri World Dark Gray Canvas (les tuiles CARTO exigent désormais une clé API). CI GitHub Actions verte sur le commit cc27e3c (typecheck, lint, 124 tests, build) et npm audit ne remonte aucune vulnérabilité.",
    limits: [
      "Statistiques descriptives uniquement : la tendance linéaire dépend de la fenêtre choisie et n’est pas désaisonnalisée ; les seuils σ ne tiennent pas compte de la saisonnalité ; aucune incertitude n’est calculée par l’application.",
      "Les prévisions sont celles d’Open-Meteo, reproduites telles quelles ; l’évaluation des prévisions passées porte sur 7 jours et se réfère à la réanalyse ERA5, pas à une observation de station ; aucun classement de modèles n’est établi et une divergence entre modèles n’est pas une erreur.",
      "La dispersion d’ensemble repose sur 50 membres ECMWF IFS fournis par Open-Meteo : quantiles empiriques p10 / p50 / p90, sans probabilité calibrée ; aucun quantile n’est publié sous 5 membres valides.",
      "Qualité de l’air : indices et polluants CAMS fournis par Open-Meteo, indicatifs, sans valeur réglementaire ni avis médical. Alertes officielles : NWS uniquement (États-Unis) ; aucune alerte officielle n’est affichée pour l’Europe (Meteoalarm non intégré).",
      "L’historique provient de la réanalyse ERA5 / ERA5-Land (grille d’environ 9 à 25 km), pas de stations locales.",
      "Offre gratuite Open-Meteo non commerciale : quotas 600/min · 5 000/h · 10 000/j · 300 000/mois, données CC BY 4.0 (attribution Open-Meteo et fournisseurs de modèles) ; usage commercial = plan payant.",
      "Pas de comptes ni de base de données : préférences et analyses récentes restent dans le localStorage du navigateur ; le rate limiting est en mémoire, à l’échelle d’une instance ; pas de fournisseur de repli ni de disjoncteur.",
      "Les scores Lighthouse ne sont pas documentés dans le dépôt et la carte dépend d’un fond tiers Esri World Dark Gray Canvas (données OpenStreetMap ; conditions d’utilisation Esri non auditées pour un fort trafic).",
    ],
    disclaimer:
      "Projet personnel et indépendant. Les données proviennent d’Open-Meteo (CC BY 4.0) et les alertes du NWS (NOAA) ; l’application n’émet aucune alerte météorologique officielle et n’est affiliée à aucun service météorologique.",
  },
  {
    slug: "ecu-master-lab",
    name: "ECU Master Lab",
    category: "Automobile · Analyse de données",
    year: "2026",
    period: "2026",
    status: "demo",
    statusLabel: "Démonstrateur en ligne",
    maturity: "Prototype avancé — frontend public en ligne, backend à revalider",
    tagline: "Un moteur d’analyse de fichiers ECU augmenté par l’IA, sans lui confier la mécanique interne.",
    summary:
      "Démonstrateur d’analyse de fichiers de calculateurs automobiles : détection de format, identification processeur / mémoire, cartographies, checksums, référentiel et assistant IA Mistral.",
    role: "Conception fonctionnelle et technique, développement assisté par IA, moteur d’analyse et API",
    featured: false,
    visual: {
      blueprint: {
        code: "ECU / ANALYSIS ENGINE",
        title: "Du fichier binaire au rapport d’analyse",
        subtitle: "Next.js · FastAPI · Moteur modulaire · Mistral AI · PostgreSQL / Neon",
        cells: [
          { label: "Formats", value: "BIN · HEX · ORI · FRF" },
          { label: "Moteur", value: "Format, processeur, mémoire, cartes, checksums" },
          { label: "IA", value: "Mistral en assistance, moteur comme source" },
          { label: "Licence", value: "MIT — dépôt public" },
        ],
      },
      caption:
        "Schéma de principe — la landing publique affiche des chiffres marketing (« 10K+ », « 98 % », « 45 s ») non étayés par les sources techniques ; ils ne sont pas repris ici.",
      disclaimer:
        "Les chiffres marketing affichés sur la landing publique (« 10K+ », « 98 % », « 45 s ») ne sont pas étayés par les sources techniques et ne sont pas repris dans ce portfolio.",
    },
    links: [
      { label: "Ouvrir le démonstrateur", href: "https://ecu-master-lab.vercel.app/", kind: "live" },
      { label: "Code source — licence MIT", href: "https://github.com/zakarooo/Ecu-Master-Lab", kind: "code" },
    ],
    stack: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "SQLAlchemy", "PostgreSQL / Neon", "Mistral AI", "Railway", "Vercel"],
    context: [
      "L’analyse de fichiers de calculateurs automobiles (BIN, HEX, ORI, FRF) mobilise des connaissances rares : identification du processeur, cartographie mémoire, localisation des maps, contrôle des checksums. Les outils historiques demandent une expertise pointue et beaucoup de manipulations.",
      "ECU Master Lab explore une autre voie : un moteur d’analyse modulaire qui extrait et structure l’information, avec un assistant IA pour reformuler et enrichir le diagnostic — sans lui déléguer les vérifications techniques.",
    ],
    objective:
      "Rendre l’analyse de fichiers ECU plus lisible et plus guidée : identifier automatiquement le calculateur, détecter les zones mémoire et les cartographies, vérifier les checksums et produire un rapport exploitable.",
    solution: [
      "Le backend Python / FastAPI est organisé autour d’un moteur d’analyse en modules : détection de format, identification processeur et mémoire, détection et normalisation des maps, lecture / écriture de valeurs, moteur de checksums, parseur A2L, import DAMOS, recherche sémantique et scoring.",
      "L’interface Next.js expose les projets, analyses, référentiel, intelligence et modification de fichiers. Un workflow expert, des notifications Telegram et un espace d’administration complètent l’ensemble. Mistral AI intervient comme couche d’assistance, le moteur restant la source des données techniques.",
    ],
    features: [
      {
        title: "Analyse de fichiers ECU",
        description: "Upload BIN / HEX / ORI / FRF et analyse modulaire : format, processeur, mémoire, segments, cartographies, checksums.",
      },
      {
        title: "Référentiel & signatures",
        description: "Base de fabricants, modèles ECU, processeurs et signatures ; import A2L et DAMOS.",
      },
      {
        title: "Assistant IA Mistral",
        description: "Couche d’analyse et de reformulation branchée sur les résultats du moteur, sans remplacer les contrôles.",
      },
      {
        title: "Workflow expert",
        description: "Validation experte avant traitement, notifications et journal d’audit.",
      },
      {
        title: "Administration",
        description: "Gestion des utilisateurs, projets, référentiel et suivi des analyses.",
      },
    ],
    architectureIntro:
      "Une séparation nette entre le moteur d’analyse déterministe, l’assistance IA et les interfaces. Le backend est déployé séparément du frontend.",
    architecture: [
      {
        label: "Interface",
        title: "Next.js 14 · React 18 · TypeScript",
        items: ["Landing publique", "Dashboard", "Analyse & upload", "Référentiel & intelligence"],
      },
      {
        label: "API",
        title: "FastAPI · SQLAlchemy · Alembic",
        items: ["Routes v1 / v2 / v3", "Authentification JWT", "Projets & analyses", "Workflow expert"],
      },
      {
        label: "Moteur ECU",
        title: "Modules Python spécialisés",
        items: ["Format, processeur, mémoire", "Cartographies & checksums", "A2L / DAMOS", "Rapports & scoring"],
      },
      {
        label: "IA",
        title: "Mistral AI",
        items: ["Assistant d’analyse", "Enrichissement des rapports", "Agent d’analyse ECU"],
      },
      {
        label: "Données & infra",
        title: "PostgreSQL / Neon · Railway · Vercel",
        items: ["Migrations Alembic", "Frontend Vercel", "Backend Railway", "Dépôt public MIT"],
      },
    ],
    challenges: [
      {
        challenge: "Les formats et les calculateurs sont nombreux et mal documentés.",
        response:
          "Découpage en modules spécialisés (format, processeur, mémoire, cartographies, checksums, A2L, DAMOS) et croisement de signatures plutôt qu’une heuristique unique.",
      },
      {
        challenge: "L’IA ne doit pas inventer de données techniques.",
        response:
          "Le moteur extrait et calcule les informations ; Mistral intervient comme couche d’assistance et de mise en forme, avec les résultats du moteur comme contexte.",
      },
      {
        challenge: "Un outil aussi sensible exige un cadre d’usage clair.",
        response:
          "Workflow expert, journal d’audit et licence open source. Le projet est présenté comme un démonstrateur technique, pas comme une promesse de calibration automatique fiable à 100 %.",
      },
    ],
    metrics: [
      { value: "4", label: "formats documentés", note: "BIN, HEX, ORI, FRF — README du projet" },
      { value: "MIT", label: "licence open source", note: "Dépôt GitHub public" },
      { value: "2", label: "specs E2E Playwright", note: "auth.spec.ts et business.spec.ts présents dans le dépôt" },
      { value: "6", label: "modules de test backend", note: "Auth, admin, sécurité, projets, santé, base" },
    ],
    verification:
      "Contrôle du 15 décembre 2026 : le frontend public répond en HTTP 200 et le dépôt GitHub est accessible. Le endpoint de santé backend documenté renvoie 404 : le backend n’a pas pu être revalidé lors de cet audit.",
    limits: [
      "Le statut réel est celui d’un prototype avancé : le frontend est en ligne, mais le parcours complet et le backend n’ont pas été re-testés de bout en bout.",
      "Les chiffres marketing de la landing publique (10K+ fichiers, 98 % de précision, 45 s) ne sont pas documentés dans les sources et sont volontairement écartés.",
      "La modification de fichiers ECU est un domaine à fort risque : aucune garantie de sécurité moteur n’est revendiquée et toute utilisation réelle exige une validation par un professionnel.",
    ],
  },
  {
    slug: "immobilier-eco-report",
    name: "Immobilier Éco-Report",
    category: "PropTech · Open data & GIS",
    year: "2026",
    period: "2026",
    status: "demo",
    statusLabel: "Démonstrateur en ligne",
    maturity: "Démonstrateur open source — fonctionnalités documentées et testées, pas de parcours commercial",
    tagline: "Croiser servitudes, urbanisme, risques et DPE pour un bien, puis tout expliquer dans un rapport.",
    summary:
      "Application open source qui agrège les données publiques françaises autour d’une adresse — cadastre, urbanisme, Géorisques, ADEME — calcule un score et génère un rapport PDF complet.",
    role: "Conception et développement full-stack, orchestration des connecteurs open data, GIS et génération PDF",
    featured: true,
    visual: {
      src: "/images/projects/immobilier-eco-report.webp",
      alt: "Capture de la page d’accueil publique d’Immobilier Éco-Report",
      caption: "Landing publique d’Immobilier Éco-Report — capture du 15 décembre 2026.",
    },
    links: [
      { label: "Ouvrir le démonstrateur", href: "https://immobilier-eco-report.vercel.app/", kind: "live" },
    ],
    stack: ["Python 3.12", "FastAPI", "SQLAlchemy 2", "PostgreSQL 16", "PostGIS", "WeasyPrint", "Next.js 15", "React 19", "Tailwind CSS 4", "Leaflet", "Docker"],
    context: [
      "Pour évaluer un bien immobilier, les informations utiles sont dispersées entre plusieurs administrations et producteurs de données : cadastre, servitudes et zonages d’urbanisme, risques naturels et technologiques, historique DPE. Chaque source a son format, ses limites et ses pannes.",
      "Immobilier Éco-Report montre qu’un produit data solide peut être construit sans clé commerciale, en s’appuyant exclusivement sur des API publiques françaises et en rendant chaque donnée traçable jusqu’à sa source.",
    ],
    objective:
      "À partir d’une adresse, reconstituer un dossier complet du bien — juridique, foncier, environnemental et énergétique — calculer un score lisible et produire un rapport PDF scannable.",
    solution: [
      "Le backend FastAPI orchestre cinq familles de connecteurs : géocodage Etalab, parcelles cadastrales, risques et radon Géorisques, servitudes et zonages PLU IGN, historique DPE ADEME. Chaque appel est typé, limité dans le temps, réessayé avec backoff et jitter ; un fournisseur indisponible produit un avertissement, pas un échec global.",
      "Les parcelles sont stockées en géométrie PostGIS (ST_Polygon, EPSG:4326). Un moteur de score pondère les impacts, un journal d’audit conserve la traçabilité de chaque rapport et WeasyPrint transforme un gabarit HTML en PDF. Le frontend Next.js affiche le tableau de bord et la carte.",
    ],
    features: [
      {
        title: "Recherche par adresse",
        description: "Géocodage Etalab, identification de la parcelle cadastrale et géométrie PostGIS.",
      },
      {
        title: "Analyse juridique & urbanisme",
        description: "Servitudes (SUP), zonages PLU et contraintes via l’API Carto de l’IGN.",
      },
      {
        title: "Bilan écologique",
        description: "Risques Géorisques, radon, sols pollués, historique DPE ADEME et recommandations de travaux.",
      },
      {
        title: "Score & rapport PDF",
        description: "Score global pondéré 0–100, version de moteur, journal d’audit et export PDF WeasyPrint.",
      },
      {
        title: "Résilience des sources",
        description: "Timeouts dédiés, retries exponentiels, dégradation gracieuse avec warnings par connecteur.",
      },
    ],
    architectureIntro:
      "Une architecture trois tiers conteneurisée : PostGIS pour la donnée géographique, FastAPI pour l’orchestration et l’analyse, Next.js pour la lecture et la carte.",
    architecture: [
      {
        label: "Interface",
        title: "Next.js 15 · React 19 · Tailwind CSS 4",
        items: ["Dashboard d’analyse", "Recherche d’adresse", "Carte Leaflet", "Panneaux juridique / éco / synthèse"],
      },
      {
        label: "API",
        title: "FastAPI · Pydantic v2 · httpx · tenacity",
        items: ["Endpoints properties / reports", "Client HTTP typé", "Retries & timeouts", "Erreurs RFC 7807"],
      },
      {
        label: "Services",
        title: "Connecteurs open data & orchestration",
        items: ["Etalab", "Cadastre", "Géorisques / BRGM", "IGN · ADEME"],
      },
      {
        label: "Données",
        title: "PostgreSQL 16 + PostGIS",
        items: ["Properties & géométries", "Easements", "Ecological reports", "Reports & audit"],
      },
      {
        label: "Rapports & ops",
        title: "WeasyPrint · Docker Compose · GitHub Actions",
        items: ["Gabarit HTML → PDF", "PostGIS + API + frontend", "CI lint / tests / build", "Alembic"],
      },
    ],
    challenges: [
      {
        challenge: "Les API publiques sont lentes, limitées ou ponctuellement indisponibles.",
        response:
          "Client HTTP par fournisseur avec timeout, retry exponentiel et jitter ; chaque connecteur est optionnel et un échec est converti en avertissement lisible dans le rapport.",
      },
      {
        challenge: "Les données géographiques ne tiennent pas dans un simple champ texte.",
        response:
          "Stockage PostGIS natif, conversion GeoJSON vers WKT, tests de géométrie et calcul de distances pour rattacher les objets au bon bien.",
      },
      {
        challenge: "Un rapport lisible ne doit pas cacher ses hypothèses.",
        response:
          "Version de moteur, journal d’audit, cohérence et avertissements sont enregistrés avec le rapport ; le score est présenté comme un indicateur pédagogique, pas comme une vérité officielle.",
      },
    ],
    metrics: [
      { value: "159", label: "tests backend", note: "Fonctions de test pytest recensées dans 25 fichiers" },
      { value: "5", label: "sources open data", note: "Etalab, cadastre, Géorisques, IGN, ADEME" },
      { value: "0", label: "clé commerciale", note: "Données publiques uniquement" },
      { value: "MIT", label: "licence open source", note: "Code publié sous licence MIT selon le README" },
    ],
    verification:
      "Contrôle du 15 décembre 2026 : la landing publique répond en HTTP 200. Le dépôt contient 25 fichiers de tests backend (159 fonctions de test), une CI GitHub Actions et une architecture Docker Compose PostgreSQL/PostGIS + API + frontend.",
    limits: [
      "Le score global est un indicateur pédagogique : il ne remplace ni le cadastre, ni les actes notariés, ni une expertise réglementée.",
      "L’authentification et la génération PDF asynchrone (file de tâches) sont identifiées comme évolutions dans le README ; le produit n’est pas présenté comme un SaaS commercial abouti.",
      "La landing publique comporte des formulations marketing (« données certifiées », « PDF officiel ») qui ne doivent pas être lues comme une certification de l’État ; seules les sources open data citées font foi.",
    ],
  },
  {
    slug: "smart-bien-maroc",
    name: "Smart Bien Maroc",
    category: "PropTech · MCP & données signées",
    year: "2026",
    period: "2026",
    status: "prototype",
    statusLabel: "Prototype",
    maturity: "Prototype pilote V1 — exécution locale, non déployé publiquement",
    tagline: "Un dossier immobilier intelligent, du géocodage au rapport signé — avec un serveur MCP au centre.",
    summary:
      "Plateforme PropTech / GIS pour le Maroc : analyse urbaine, environnementale et énergétique d’un bien, rapport PDF signé RSA + SHA-256, vérification par QR code et serveur MCP métier.",
    role: "Conception produit et architecture, API, serveur MCP, scoring déterministe, signature et qualité",
    featured: false,
    visual: {
      blueprint: {
        code: "SBM / MCP-08",
        title: "Dossier intelligent de votre bien au Maroc",
        subtitle: "Web Next.js · API FastAPI · Serveur MCP · PostGIS · Rapport signé",
        cells: [
          { label: "Flux", value: "check → pay → report → verify → partners" },
          { label: "MCP", value: "8 outils exposés dans le code" },
          { label: "Intégrité", value: "SHA-256 + signature RSA + QR" },
          { label: "Langues", value: "FR / AR (RTL)" },
        ],
      },
      caption: "Schéma de principe — aucun visuel d’interface n’est disponible dans le dossier source.",
    },
    links: [],
    stack: ["Next.js 15", "React 19", "Tailwind CSS 4", "next-intl", "FastAPI", "Pydantic v2", "PostGIS 16", "Node.js 22", "TypeScript", "MCP SDK", "ReportLab"],
    context: [
      "Au Maroc, constituer un dossier fiable sur un bien suppose de croiser des données d’urbanisme, d’environnement, de marché et d’énergie. Les sources sont hétérogènes, certaines sont estimées, et l’utilisateur doit pouvoir distinguer ce qui est officiel de ce qui ne l’est pas.",
      "Smart Bien Maroc explore une réponse complète : une plateforme qui calcule un score déterministe, scelle un rapport vérifiable et expose ses capacités métier via le Model Context Protocol pour être consommée par des agents.",
    ],
    objective:
      "Livrer un pilote fonctionnel en local — web, API, serveur MCP et PostGIS — couvrant le parcours complet de la saisie d’une adresse à la vérification d’authenticité d’un rapport, en français et en arabe.",
    solution: [
      "Le monorepo réunit une application web Next.js bilingue FR / AR (RTL), une API FastAPI qui produit un PDF de deux pages et un serveur MCP TypeScript exposant les outils métier : géocodage, urbanisme, environnement, estimations de marché, score énergétique, génération de rapport, vérification d’authenticité et score anti-hallucination.",
      "Le rapport porte une empreinte SHA-256 du payload canonique, une signature RSA et un QR code de vérification. Le paiement est simulé (49 MAD) et un jeton JWT conditionne la génération du rapport, ce qui permet de tester le parcours complet sans encaisser de vrai paiement.",
    ],
    features: [
      {
        title: "Serveur MCP métier",
        description: "Outils typés pour géocoder, interroger urbanisme et environnement, estimer le marché, calculer l’énergie, générer et vérifier un rapport.",
      },
      {
        title: "Scoring déterministe",
        description: "Score Smart, potentiel énergétique et qualification calculés par règles, avec traçabilité des sources.",
      },
      {
        title: "Rapport scellé",
        description: "PDF deux pages, empreinte SHA-256, signature RSA, QR code et page de vérification publique.",
      },
      {
        title: "Bilingue FR / AR RTL",
        description: "Interface et PDF en français et en arabe, avec parité de clés et logique RTL.",
      },
      {
        title: "Parcours partenaire",
        description: "Mise en relation avec des partenaires qualifiés après génération du dossier.",
      },
    ],
    architectureIntro:
      "Trois services indépendants partagent la même base PostGIS : le web, l’API et le serveur MCP. Cette séparation permet de tester les outils MCP indépendamment de l’interface.",
    architecture: [
      {
        label: "Web",
        title: "Next.js 15 · React 19 · next-intl",
        items: ["Parcours /check", "Rapport /report/[code]", "Vérification /verify/[code]", "FR / AR RTL"],
      },
      {
        label: "API",
        title: "FastAPI · Pydantic v2 · ReportLab",
        items: ["Propriétés & scoring", "PDF 2 pages", "Paiement mock + JWT", "Signatures RSA"],
      },
      {
        label: "MCP",
        title: "Node 22 · TypeScript · MCP SDK 1.30",
        items: ["8 outils métier", "Transport stdio / HTTP", "Data Trust Engine", "Anti-hallucination"],
      },
      {
        label: "Données",
        title: "PostgreSQL 16 + PostGIS",
        items: ["Parcelles & zonages", "Espaces verts / POI", "Rapports & signatures", "Journal d’audit"],
      },
    ],
    challenges: [
      {
        challenge: "Mélanger données officielles, estimations et données manquantes sans tromper l’utilisateur.",
        response:
          "Data Trust Engine avec étiquetage de provenance (officiel, estimé, calculé, public) et qualification de confiance ; le rapport explicite ses sources.",
      },
      {
        challenge: "Prouver qu’un rapport n’a pas été altéré.",
        response:
          "Canonicalisation du payload, empreinte SHA-256, signature RSA et vérification via QR code et page dédiée.",
      },
      {
        challenge: "Un audit a révélé des écarts entre la promesse et le prototype.",
        response:
          "Les constats sont documentés : paiement simulé, géocodage de repli à durcir, outil anti-hallucination non branché dans le flux principal, pas de CI/CD. Le projet est classé prototype, pas production.",
      },
    ],
    metrics: [
      { value: "8", label: "outils MCP exposés", note: "Registre de code — le README en annonce 9" },
      { value: "17 + 7", label: "tests annoncés", note: "17 tests MCP et 7 tests d’intégration API (README)" },
      { value: "FR / AR", label: "bilingue avec RTL", note: "Web et PDF" },
      { value: "57 / 100", label: "audit interne", note: "« Prototype pilote solide, non production-ready », 12 août 2026" },
    ],
    verification:
      "Audit interne MASTER_AUDIT du 12 août 2026 fondé sur l’inspection du code et la vérification des services locaux (web, API, MCP, PostGIS). Aucun site public n’a été identifié lors du contrôle du 15 décembre 2026.",
    limits: [
      "Prototype non déployé : pas de URL publique, pas de HTTPS, pas de CI/CD au moment de l’audit.",
      "Paiement simulé uniquement : aucun prestataire d’encaissement réel, aucun reçu ni webhook.",
      "Écarts connus : géocodage de repli fabriquant des coordonnées fictives, outil anti-hallucination non branché dans le flux principal, consentement RGPD incomplet.",
      "Incohérence de comptage : le README annonce 9 outils MCP, le registre de code en expose 8.",
    ],
  },
  {
    slug: "mihob",
    name: "MIHOB",
    category: "Outils métier · Local-first",
    year: "2026",
    period: "2026",
    status: "prototype",
    statusLabel: "Prototype",
    maturity: "Prototype fonctionnel — PWA et packaging Tauri, données locales, pas de SaaS en ligne",
    tagline: "Facturer, suivre ses recettes et préparer sa déclaration URSSAF, sans dépendre d’un backend.",
    summary:
      "Application de gestion de micro-entreprise : clients, devis, factures, paiements, livre des recettes, calculs de déclaration et PDF, pensée local-first et packagée en PWA / Tauri.",
    role: "Conception produit, développement front-end et logique métier, génération PDF, packaging Tauri",
    featured: false,
    visual: {
      src: "/images/projects/mihob.webp",
      alt: "Capture de l’interface de démonstration MIHOB",
      caption: "Interface de démonstration MIHOB — export statique local capturé le 15 décembre 2026. Les données affichées sont fictives.",
    },
    links: [{ label: "Code source GitHub", href: "https://github.com/zakarooo/mihob", kind: "code" }],
    stack: ["Next.js 16", "React 19", "TypeScript", "Zustand", "jsPDF", "Tauri 2", "PWA", "GitHub Actions"],
    context: [
      "Un micro-entrepreneur n’a pas besoin d’un ERP. Il a besoin de facturer correctement, de savoir qui a payé, de suivre ses recettes et de préparer sa déclaration sans ressaisie.",
      "MIHOB explore une approche local-first : les données restent sur l’appareil, l’application fonctionne sans backend et peut être installée comme PWA ou packagée en application desktop / mobile avec Tauri.",
    ],
    objective:
      "Couvrir le cycle de gestion quotidien d’une micro-entreprise — devis, factures, paiements, recettes, déclaration — avec des calculs traçables et des documents PDF professionnels.",
    solution: [
      "L’application organise les données autour des clients, prestations, devis, factures, paiements et véhicules. Les calculs de déclaration répartissent les recettes entre vente et prestation de services, en tenant compte des remises, des statuts de facture et des paiements encaissés.",
      "Les documents (devis, factures) sont générés avec jsPDF et jsPDF-AutoTable, avec un chemin spécifique pour l’environnement Tauri. L’état applicatif est géré avec Zustand et persisté localement. Les workflows GitHub Actions construisent les cibles desktop et mobiles.",
    ],
    features: [
      {
        title: "Devis & factures",
        description: "Création, édition, détail et statuts ; génération PDF avec jsPDF et tableaux automatiques.",
      },
      {
        title: "Paiements & livre des recettes",
        description: "Suivi des encaissements, des impayés et des recettes par période.",
      },
      {
        title: "Déclaration URSSAF",
        description: "Calculs par catégorie (vente / service) à partir des factures et paiements, avec détail des montants.",
      },
      {
        title: "Clients, prestations, véhicules",
        description: "Référentiels simples pour retrouver lignes, historiques et informations utiles.",
      },
      {
        title: "Local-first & multi-plateforme",
        description: "Persistance locale, export statique, PWA et packaging Tauri pour desktop et mobile.",
      },
    ],
    architectureIntro:
      "Pas de serveur applicatif : l’appareil est la source de vérité. Le même socle Next.js est exporté en statique et embarqué dans Tauri pour les cibles natives.",
    architecture: [
      {
        label: "Interface",
        title: "Next.js 16 · React 19 · Tailwind CSS",
        items: ["Dashboard", "Factures & devis", "Déclaration", "Livre des recettes"],
      },
      {
        label: "Logique métier",
        title: "TypeScript · Zustand",
        items: ["Calculs micro-entreprise", "Répartition vente / service", "Statuts & paiements", "Persistance locale"],
      },
      {
        label: "Documents",
        title: "jsPDF · jsPDF-AutoTable",
        items: ["Factures PDF", "Devis PDF", "Chemin Tauri", "Export local"],
      },
      {
        label: "Distribution",
        title: "PWA · Tauri 2 · GitHub Actions",
        items: ["Build web statique", "Desktop", "Android / iOS", "CI mobile"],
      },
    ],
    challenges: [
      {
        challenge: "Fonctionner sans backend fiable ni connexion permanente.",
        response:
          "Architecture local-first : les données vivent sur l’appareil et l’application n’a aucune dépendance serveur pour fonctionner.",
      },
      {
        challenge: "La même base doit tourner dans un navigateur et dans une webview native.",
        response:
          "Export statique Next.js et couche de génération PDF adaptée à Tauri, avec un pipeline CI dédié aux builds mobiles.",
      },
      {
        challenge: "Les calculs de déclaration ne doivent pas être approximatifs.",
        response:
          "Fonctions métier dédiées et testables : répartition par catégorie, prorata des paiements, exclusion des factures annulées.",
      },
    ],
    metrics: [
      { value: "15", label: "vues métier", note: "Pages de l’application (dashboard, factures, devis, déclaration…)" },
      { value: "PDF", label: "devis & factures", note: "Génération jsPDF / AutoTable" },
      { value: "PWA + Tauri", label: "multi-plateforme", note: "Web, desktop et cibles mobiles" },
      { value: "Public", label: "dépôt GitHub", note: "github.com/zakarooo/mihob" },
    ],
    verification:
      "Contrôle du 15 décembre 2026 : l’export statique du dépôt (dossier out/) a été servi localement, l’interface de démonstration répond et a été capturée. Le dépôt public et l’historique de builds mobiles sont accessibles.",
    limits: [
      "Ce n’est pas un SaaS en ligne : il n’y a ni backend, ni synchronisation multi-appareils, ni comptes utilisateurs.",
      "Les données sont stockées localement : la sauvegarde et la sécurité physique de l’appareil relèvent de l’utilisateur.",
      "Le produit n’est pas présenté comme un logiciel comptable certifié ; la déclaration assistée ne remplace pas la validation des textes officiels.",
    ],
  },
  {
    slug: "vision-field-control",
    name: "Vision Field Control",
    category: "Prototype métier · Sécurité incendie",
    year: "2026",
    period: "2026",
    status: "prototype",
    statusLabel: "Prototype",
    maturity: "Prototype métier — non publié, non commercialisé",
    tagline: "Un prototype de contrôle terrain pour tracer interventions, preuves et actions correctives.",
    summary:
      "Prototype métier de suivi des interventions de sécurité incendie : rôles et autorisations, checklists numériques, équipements, anomalies, actions correctives et rapports PDF signés.",
    role: "Conception fonctionnelle et technique (déclaré au CV v5) — aucun dépôt ni capture n’a été retrouvé dans le dossier source",
    featured: false,
    visual: {
      blueprint: {
        code: "VFC / PROTOTYPE",
        title: "Contrôle terrain des interventions SSI",
        subtitle: "Rôles · Checklists · Anomalies · Rapports signés · Journal d’audit",
        cells: [
          { label: "Rôles", value: "RBAC 10 rôles" },
          { label: "Données", value: "PostgreSQL — 2 rôles à privilèges séparés" },
          { label: "Traçabilité", value: "Journal d’audit chaîné + QR code" },
          { label: "Validation", value: "Tests unitaires, intégration et e2e" },
        ],
      },
      caption: "Schéma de principe — aucun visuel d’interface ni dépôt public n’est disponible dans le dossier source.",
    },
    links: [],
    stack: ["Next.js 16", "PostgreSQL", "RBAC", "Rapports PDF signés", "QR code", "Tests unitaires / intégration / e2e"],
    context: [
      "Le suivi d’interventions de sécurité incendie exige de savoir qui a fait quoi, quand, avec quelle preuve et quelle suite a été donnée à une anomalie. Un simple formulaire partagé ne suffit pas : il faut des rôles, des validations et une piste d’audit.",
      "Vision Field Control est un prototype métier personnel conçu pour structurer ce processus, de la checklist terrain jusqu’au rapport signé et à l’action corrective.",
    ],
    objective:
      "Définir et outiller un flux fiable de contrôle terrain : rôles et permissions, checklists, équipements, interventions, anomalies, actions correctives, preuves et rapports.",
    solution: [
      "Le prototype structure les données et les workflows autour des interventions et des anomalies. Chaque étape impose des preuves attendues et des validations obligatoires ; les rapports PDF sont signés et tracés par QR code, et les actions correctives assurent la suite donnée.",
      "L’architecture décrite au CV v5 repose sur Next.js 16 et PostgreSQL avec deux rôles à privilèges séparés, un RBAC à 10 rôles, un journal d’audit chaîné et trois environnements. Des tests unitaires, d’intégration et de bout en bout sont mentionnés.",
    ],
    features: [
      {
        title: "Rôles & autorisations",
        description: "RBAC à 10 rôles et deux rôles PostgreSQL à privilèges séparés (déclaré au CV v5).",
      },
      {
        title: "Interventions & checklists",
        description: "Suivi structuré des interventions, checklists numériques et équipements.",
      },
      {
        title: "Anomalies & actions correctives",
        description: "Déclaration, qualification, traitement et suivi des actions correctives.",
      },
      {
        title: "Rapports PDF signés",
        description: "Rapports signés avec traçabilité par QR code.",
      },
      {
        title: "Journal d’audit chaîné",
        description: "Traçabilité des actions et validation sur trois environnements.",
      },
    ],
    architectureIntro:
      "Description issue du CV v5. Aucun schéma d’architecture détaillé n’étant présent dans le dossier source, les couches ci-dessous restent volontairement au niveau déclaré.",
    architecture: [
      {
        label: "Interface",
        title: "Next.js 16",
        items: ["Interventions", "Checklists", "Anomalies", "Rapports"],
      },
      {
        label: "Sécurité",
        title: "RBAC & PostgreSQL",
        items: ["10 rôles", "2 rôles à privilèges séparés", "Journal d’audit chaîné", "3 environnements"],
      },
      {
        label: "Documents & preuves",
        title: "PDF signés · QR code",
        items: ["Rapports signés", "Traçabilité", "Actions correctives"],
      },
      {
        label: "Qualité",
        title: "Tests automatisés",
        items: ["Tests unitaires", "Tests d’intégration", "Tests e2e"],
      },
    ],
    challenges: [
      {
        challenge: "Garantir qu’une intervention produit une preuve opposable.",
        response:
          "Workflows avec preuves attendues, validations obligatoires, rapports signés et traçabilité QR code.",
      },
      {
        challenge: "Séparer les responsabilités sans compliquer l’usage terrain.",
        response:
          "RBAC à 10 rôles et séparation des privilèges en base, avec un journal d’audit chaîné pour reconstituer les décisions.",
      },
    ],
    metrics: [
      { value: "10", label: "rôles RBAC", note: "Déclaré au CV v5" },
      { value: "2", label: "rôles PostgreSQL séparés", note: "Privilèges distincts" },
      { value: "3", label: "environnements", note: "Développement, test, production (déclaré)" },
      { value: "PDF + QR", label: "rapports signés", note: "Traçabilité par QR code" },
    ],
    verification:
      "Source unique : CV AI Product Builder v5 (décembre 2026), qui qualifie le projet de prototype 2026. Aucun dépôt, site en ligne, capture ou document technique dédié n’a été identifié dans le dossier source lors de l’audit du 15 décembre 2026.",
    limits: [
      "Prototype non publié et non commercialisé : aucune démonstration publique n’est proposée.",
      "Toutes les caractéristiques techniques sont déclaratives (CV) et n’ont pas pu être vérifiées sur un dépôt ou une application.",
      "Aucune affiliation, partenariat, validation ou utilisation par une entreprise ou une marque existante n’est revendiquée. Le nom du prototype est un simple intitulé de travail.",
    ],
    disclaimer:
      "Projet personnel de prototype. Aucune affiliation, partenariat ou validation officielle avec une entreprise ou une marque existante n’est revendiquée.",
  },
];

export const projectsBySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));

export const featuredProjects = projects.filter((project) => project.featured);

export const statusMeta = {
  production: { label: "En production", tone: "green" },
  demo: { label: "Démonstrateur en ligne", tone: "blue" },
  prototype: { label: "Prototype", tone: "amber" },
} as const;
