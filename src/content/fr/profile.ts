import type { TimelineItem } from "../types";

export const about = {
  hero: {
    eyebrow: "À propos",
    title: "De l’image au",
    titleAccent: "système intelligent.",
    intro:
      "Un parcours commencé dans les logiciels de gestion, prolongé par quinze ans d’image et de production audiovisuelle, aujourd’hui tourné vers la conception de produits IA fiables.",
  },
  story: {
    eyebrow: "Le fil rouge",
    title: "Ni reconversion improvisée, ni double vie : une même pratique de la fabrication.",
    paragraphs: [
      "Formé en gestion informatique (PGIE, 1995–1997), je commence par écrire des logiciels de gestion pour MAMDA / MCMA à Rabat. J’y apprends la logique métier, les données et la maintenance : ce qu’un produit doit à ceux qui l’utilisent tous les jours.",
      "À partir de 2002, je deviens infographiste chez EURO.DK. Pendant quatorze ans, je traduis des contenus en supports visuels lisibles et je contrôle leur cohérence avant livraison.",
      "En 2010, je fonde Zak Prod. Réalisation, tournage, montage, postproduction, direction de production : je découvre que livrer un film, c’est déjà piloter un produit — un budget, des délais, des dépendances, des choix artistiques et une équipe.",
      "Depuis décembre 2025, je conçois et développe des applications IA de bout en bout. Student Up, DroitSéjour, Éco-Report, ECU Master Lab, Smart Bien Maroc : le cadrage sert à définir le besoin, le montage à ordonner l’architecture, la lumière à rendre l’essentiel lisible, et la production à tenir la livraison.",
    ],
  },
  principles: [
    {
      number: "01",
      title: "La vérité métier reste côté serveur.",
      text:
        "Dans Student Up, le modèle ne reçoit jamais la réponse attendue : il appelle un outil de vérification déterministe. Dans Smart Bien Maroc, les scores sont calculés par des règles, pas inventés par un LLM.",
    },
    {
      number: "02",
      title: "Un agent utile est un agent borné.",
      text:
        "Outils typés, données minimales, budget journalier, journaux et garde-fous. L’autonomie d’un agent doit être un choix d’architecture, pas un effet de style.",
    },
    {
      number: "03",
      title: "Un produit se prouve par ses traces.",
      text:
        "Tests automatisés, documentation, journal d’audit, limites explicitées. Ce portfolio distingue lui-même ce qui est en production, en démonstration ou encore au stade de prototype.",
    },
  ],
  timelineTitle: {
    eyebrow: "Parcours",
    title: "Les chapitres, dans l’ordre.",
    note: "Éléments repris du CV AI Product Builder (version 5, décembre 2026) et des projets documentés.",
  },
  timeline: [
    {
      period: "1995 — 1997",
      title: "Technicien en gestion informatique",
      organisation: "PGIE",
      description:
        "Formation de niveau Bac+2. Premières bases en informatique de gestion, données et procédures.",
    },
    {
      period: "1997 — 1998",
      title: "Programmeur logiciels de gestion",
      organisation: "MAMDA / MCMA · Rabat",
      description:
        "Développement de logiciels de gestion, analyse fonctionnelle et maintenance.",
    },
    {
      period: "2002 — 2016",
      title: "Infographiste",
      organisation: "EURO.DK",
      description:
        "Supports graphiques et documents visuels ; contrôle de la cohérence graphique et de la qualité des livrables.",
    },
    {
      period: "Mai 2010 — aujourd’hui",
      title: "Réalisateur audiovisuel & directeur de production",
      organisation: "Zak Prod",
      description:
        "Production de contenus, direction de projets, tournage, montage et postproduction. Intégration progressive d’outils numériques et d’IA dans les méthodes de production.",
      current: true,
    },
    {
      period: "Déc. 2025 — aujourd’hui",
      title: "Développeur IA & Full-Stack indépendant",
      organisation: "Indépendant",
      description:
        "Conception et mise en production de Student Up, DroitSéjour et de systèmes IA associés : architecture, agents, RAG, MCP, tests, sécurité et documentation.",
      current: true,
    },
  ] satisfies TimelineItem[],
  facts: {
    title: "En bref",
    items: [
      { label: "Localisation", value: "Paris / Île-de-France" },
      { label: "Mobilité", value: "Île-de-France" },
      { label: "Disponibilité", value: "À partir de février 2027" },
      { label: "Langues", value: "Français natif · Anglais B1" },
      { label: "Formation", value: "Niveau Bac+2 — Technicien Gestion informatique, PGIE (1995–1997)" },
    ],
    certificationsTitle: "Certifications",
    certifications: [
      "Google — AI Fundamentals",
      "Google — AI for Research and Insights",
      "Google — AI for Brainstorming and Planning",
      "Google — AI for Writing and Communicating",
    ],
  },
  targets: {
    eyebrow: "Ce que je recherche",
    title: "Des rôles où la conception produit rencontre la technique.",
    roles: [
      "AI Product Builder",
      "Concepteur de solutions IA",
      "AI Solutions Developer",
      "AI Agent Developer",
      "AI Automation Specialist",
      "Développeur SaaS",
    ],
  },
  cta: {
    title: "Envie de voir comment cela se traduit en produit ?",
    text: "Les fiches projets détaillent le contexte, l’architecture, les arbitrages et les limites de chaque réalisation.",
    primary: { label: "Voir les projets", href: "/projets" },
    secondary: { label: "Télécharger le CV", href: "/cv/CV_Hicham_Basr_AI_Product_Builder.pdf" },
  },
} as const;

export const skillsPage = {
  hero: {
    eyebrow: "Compétences",
    title: "Sept domaines.",
    titleAccent: "Des preuves dans chacun.",
    intro:
      "Pas de pourcentages arbitraires. Pour chaque compétence, les outils réellement mobilisés et les projets où ils le sont.",
  },
  note:
    "Cette page décrit les pratiques démontrées dans les projets documentés. Elle ne prétend pas couvrir des expertises absentes du dossier (fine-tuning, MLOps à grande échelle, etc.).",
  stackTitle: "Stack transverse",
  stackSubtitle: "Outils et technologies mobilisés à travers les projets",
  stack: [
    {
      title: "Langages & frameworks",
      items: ["TypeScript", "JavaScript", "React 19", "Next.js 16", "Node.js", "Python", "FastAPI", "Tailwind CSS", "API REST"],
    },
    {
      title: "IA & agents",
      items: ["Mastra", "Vercel AI SDK", "MCP", "RAG (Mistral)", "Tool calling (Zod)", "Groq", "OpenRouter", "Mistral", "OpenCode"],
    },
    {
      title: "Données & infrastructure",
      items: ["PostgreSQL", "Neon", "Drizzle ORM", "Prisma", "SQLite", "Redis", "PostGIS", "Vercel", "Railway", "Docker", "Cloudflare R2"],
    },
    {
      title: "Qualité & sécurité",
      items: ["Vitest", "Playwright", "pytest", "ESLint", "Prettier", "RBAC", "CSP par nonce", "RGPD / AIPD", "Signatures RSA / SHA-256"],
    },
  ],
} as const;
