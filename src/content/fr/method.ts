import type { MethodStep } from "../types";

export const methodPage = {
  hero: {
    eyebrow: "Méthode",
    title: "Un agent accélère.",
    titleAccent: "Il ne décide pas à ma place.",
    intro:
      "Ma façon de livrer un produit numérique tient en huit étapes. Elles ne sont pas un rituel : chacune produit un artefact vérifiable et réduit un risque.",
  },
  intro: {
    eyebrow: "Principes",
    title: "La vitesse sans la preuve n’est qu’une démonstration.",
    paragraphs: [
      "Le développement assisté par agents change le rythme de production. Il ne change pas la responsabilité : un modèle peut proposer du code, une architecture ou un test, mais c’est moi qui définis le contrat, vérifie le résultat et réponds de ce qui est livré.",
      "Je travaille donc avec des agents comme avec des contributeurs rapides mais faillibles : périmètre écrit, branches dédiées, petites étapes, tests exécutés, revue humaine et documentation. Cette méthode est celle appliquée à Student Up, DroitSéjour et aux autres projets présentés ici.",
    ],
    steps: [
      { number: "1", title: "Analyser le besoin" },
      { number: "2", title: "Définir la solution" },
      { number: "3", title: "Concevoir l’architecture" },
      { number: "4", title: "Développer avec des agents" },
      { number: "5", title: "Vérifier & tester" },
      { number: "6", title: "Sécuriser" },
      { number: "7", title: "Déployer" },
      { number: "8", title: "Améliorer en continu" },
    ],
  },
  steps: [
    {
      number: "01",
      title: "Analyser le besoin",
      intent:
        "Comprendre le problème réel, les utilisateurs, les contraintes et ce qui ne doit surtout pas échouer.",
      deliverables: ["Cadrage fonctionnel", "Parcours & cas limites", "Critères d’acceptation", "Registre des risques"],
      evidence:
        "DroitSéjour : trois pays, quatre langues, RTL, données intimes et avertissement juridique posés dès le cadrage.",
    },
    {
      number: "02",
      title: "Définir la solution",
      intent:
        "Décider ce qui relève de l’IA, du déterministe ou de l’humain. Choisir le minimum technique qui tient la promesse.",
      deliverables: ["Périmètre V1", "Règles métier", "Modèle de données", "Choix IA / déterministe"],
      evidence:
        "Student Up : le modèle commente, le moteur calcule. Le Quality Gate et l’outil checkAnswer découlent directement de cette décision.",
    },
    {
      number: "03",
      title: "Concevoir l’architecture",
      intent:
        "Découper en composants compréhensibles, définir les contrats, anticiper les pannes, les coûts et la sécurité.",
      deliverables: ["Schéma d’architecture", "Contrats d’API & types", "Stratégie de repli", "Environnements"],
      evidence:
        "Smart Bien Maroc : web, API et serveur MCP séparés autour de PostGIS. Éco-Report : chaque connecteur open data est optionnel.",
    },
    {
      number: "04",
      title: "Développer avec des agents",
      intent:
        "Utiliser OpenCode et des agents de code pour accélérer, dans un cadre écrit et versionné. Spécifier avant de générer.",
      deliverables: ["AGENTS.md & commandes", "Branches par chantier", "Petits commits", "Pull requests relues"],
      evidence:
        "Student Up : OpenCode configuré avec AGENTS.md, branches dédiées et plus de 120 pull requests tracées dans l’historique du projet.",
    },
    {
      number: "05",
      title: "Vérifier & tester",
      intent:
        "Prouver par l’exécution : tests unitaires, intégration, E2E, qualité pédagogique, recette manuelle des parcours clés.",
      deliverables: ["Tests automatisés", "Rapport de vérification", "Scénarios E2E", "Revue des limites"],
      evidence:
        "Student Up : plus de 1 500 tests sur une base PostgreSQL 16 éphémère. DroitSéjour : 56 tests unitaires et 15 suites Playwright.",
    },
    {
      number: "06",
      title: "Sécuriser",
      intent:
        "Réduire la surface d’attaque et protéger les données : moindre privilège, validation, secrets, journalisation, conformité.",
      deliverables: ["Modèle de rôles", "Validation & rate limiting", "Gestion des secrets", "AIPD / rétention"],
      evidence:
        "Student Up : AIPD, CSP par nonce, MFA admin, sauvegardes chiffrées. DroitSéjour : contrôle de propriété 401/404 et tests IDOR.",
    },
    {
      number: "07",
      title: "Déployer",
      intent:
        "Livrer dans un environnement maîtrisé, avec des migrations sûres, unhealth check, un plan de retour arrière et des sauvegardes.",
      deliverables: ["Pipeline de déploiement", "Migrations vérifiées", "Sauvegarde & rollback", "Surveillance"],
      evidence:
        "Student Up : preflight production, 17 migrations appliquées après sauvegarde, procédure de rollback documentée.",
    },
    {
      number: "08",
      title: "Améliorer en continu",
      intent:
        "Documenter ce qui est appris, rendre la dette visible, mesurer et itérer sans cacher les limites.",
      deliverables: ["Documentation vivante", "Audits réguliers", "Backlog priorisé", "Journal des décisions"],
      evidence:
        "Étude de cas Student Up : trois pistes d’amélioration assumées (pgvector, observabilité LLM, file d’attente).",
    },
  ] satisfies MethodStep[],
  governance: {
    eyebrow: "Gouvernance des agents",
    title: "Quatre règles non négociables.",
    rules: [
      {
        number: "R1",
        title: "Le modèle propose, le serveur décide.",
        text:
          "Toute affirmation critique — correction, score, autorisation, paiement — est calculée ou vérifiée hors du modèle.",
      },
      {
        number: "R2",
        title: "Les outils sont typés et bornés.",
        text:
          "Un agent n’accède qu’à des outils explicites, avec des schémas d’entrée/sortie, un périmètre de données limité et des effets contrôlés.",
      },
      {
        number: "R3",
        title: "Les données sensibles restent hors du prompt.",
        text:
          "Le minimum nécessaire est transmis au modèle. Les réponses attendues, secrets et données d’autres utilisateurs ne sortent pas du serveur.",
      },
      {
        number: "R4",
        title: "Chaque livraison laisse une trace.",
        text:
          "Tests, journal d’audit, documentation, limites connues : ce qui n’est pas prouvé est annoncé comme non prouvé.",
      },
    ],
  },
  tools: {
    eyebrow: "Outillage",
    title: "Les outils au service de la preuve.",
    items: ["OpenCode", "AGENTS.md", "Git & branches", "Pull requests", "Vitest", "Playwright", "pytest", "GitHub Actions", "Docker", "Vercel", "Railway", "Neon"],
  },
  cta: {
    title: "Cette méthode appliquée à votre contexte ?",
    text: "Parlons du besoin, des contraintes et de ce qui doit être prouvé avant de parler stack.",
    primary: { label: "Me contacter", href: "/contact" },
    secondary: { label: "Voir les projets", href: "/projets" },
  },
} as const;
