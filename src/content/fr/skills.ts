import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    id: "ia-agents",
    number: "01",
    icon: "bot",
    title: "Intelligence artificielle & agents",
    intro:
      "Concevoir des systèmes où le modèle est un composant encadré : outils typés, vérité métier serveur, mémoire maîtrisée et coûts bornés.",
    skills: [
      "Agents Mastra",
      "Vercel AI SDK",
      "Tool calling typé (Zod)",
      "RAG — embeddings Mistral",
      "Serveur MCP",
      "Prompt & context engineering",
      "Guardrails & évaluation",
      "Groq · OpenRouter · Mistral",
    ],
    examples: [
      { label: "Student Up — tuteur Milo & checkAnswer serveur", href: "/projets/student-up" },
      { label: "DroitSéjour — RAG juridique & repli déterministe", href: "/projets/droitsejour" },
      { label: "Smart Bien Maroc — 8 outils MCP", href: "/projets/smart-bien-maroc" },
    ],
  },
  {
    id: "fullstack",
    number: "02",
    icon: "code",
    title: "Développement Full-Stack",
    intro:
      "Construire l’interface, l’API et les parcours complets avec un typage de bout en bout et des composants maintenables.",
    skills: [
      "TypeScript · JavaScript",
      "React 19",
      "Next.js 16 · App Router",
      "Node.js",
      "Python · FastAPI",
      "API REST",
      "Tailwind CSS",
      "NextAuth",
    ],
    examples: [
      { label: "Student Up — Next.js 16, React 19", href: "/projets/student-up" },
      { label: "DroitSéjour — wizard, auth, paiement", href: "/projets/droitsejour" },
      { label: "MIHOB — interface local-first", href: "/projets/mihob" },
    ],
  },
  {
    id: "architecture",
    number: "03",
    icon: "database",
    title: "Architecture & bases de données",
    intro:
      "Choisir la bonne structure de données, la bonne couche de calcul et le bon découpage — y compris pour la donnée géographique.",
    skills: [
      "PostgreSQL · Neon",
      "Drizzle ORM · Prisma",
      "SQL · SQLite",
      "PostGIS",
      "Redis",
      "Modélisation & migrations",
      "Architecture modulaire",
      "Monorepo npm workspaces",
    ],
    examples: [
      { label: "Student Up — 156 compétences, maîtrise adaptative", href: "/projets/student-up" },
      { label: "Immobilier Éco-Report — PostGIS & connecteurs", href: "/projets/immobilier-eco-report" },
      { label: "Smart Bien Maroc — web, API et MCP séparés", href: "/projets/smart-bien-maroc" },
    ],
  },
  {
    id: "automatisation",
    number: "04",
    icon: "workflow",
    title: "Automatisation & intégration",
    intro:
      "Relier des services réels, fiabiliser les échanges et automatiser ce qui peut l’être sans cacher les points de rupture.",
    skills: [
      "MCP — Model Context Protocol",
      "Intégration d’API publiques",
      "Stripe · Lemon Squeezy",
      "Resend · React Email",
      "GitHub Actions · CI",
      "Vercel · Railway · Docker",
      "Tauri · PWA",
      "Dégradation gracieuse",
    ],
    examples: [
      { label: "Immobilier Éco-Report — 5 sources open data", href: "/projets/immobilier-eco-report" },
      { label: "DroitSéjour — Lemon Squeezy & e-mails", href: "/projets/droitsejour" },
      { label: "MIHOB — PWA, Tauri et builds mobiles", href: "/projets/mihob" },
    ],
  },
  {
    id: "qualite-securite",
    number: "05",
    icon: "shield",
    title: "Qualité, tests & sécurité",
    intro:
      "Prouver ce qui fonctionne et réduire la surface de risque : tests automatisés, moindre privilège, données protégées et limites explicitées.",
    skills: [
      "Vitest · Playwright · pytest",
      "ESLint · Prettier",
      "RBAC & contrôle de propriété",
      "CSP par nonce · cookies HttpOnly",
      "RGPD · AIPD",
      "Sauvegardes chiffrées (AES-256-GCM, R2)",
      "Empreinte SHA-256 · signature RSA",
      "Journal d’audit chaîné",
    ],
    examples: [
      { label: "Student Up — 1 500+ tests & AIPD", href: "/projets/student-up" },
      { label: "DroitSéjour — 56/56 tests & 15 suites E2E", href: "/projets/droitsejour" },
      { label: "Smart Bien Maroc — rapport signé RSA / SHA-256", href: "/projets/smart-bien-maroc" },
    ],
  },
  {
    id: "audiovisuel",
    number: "06",
    icon: "camera",
    title: "Audiovisuel & création",
    intro:
      "Raconter, cadrer et produire : une pratique de l’image qui structure aujourd’hui la conception d’interfaces et de récits produit.",
    skills: [
      "Réalisation audiovisuelle",
      "Prise de vue · cadrage · composition",
      "Lumière & direction artistique",
      "Montage & postproduction",
      "Motion design",
      "Direction de production",
      "Infographie & supports visuels",
    ],
    examples: [
      { label: "Reportage Résidence Le Métropolis — 1h30 chrono", href: "/audiovisuel" },
      { label: "Zak Prod — réalisateur & directeur de production", href: "/a-propos" },
      { label: "Direction artistique des interfaces produit", href: "/projets" },
    ],
  },
  {
    id: "pedagogie",
    number: "07",
    icon: "teaching",
    title: "Pédagogie & conception e-learning",
    intro:
      "Transformer un programme scolaire en parcours jouable, exigeant sur le fond et respectueux de l’apprenant.",
    skills: [
      "Conception de parcours CP → 3e",
      "Problème inverse & tuteur socratique",
      "Référentiel de compétences",
      "Quality Gate pédagogique",
      "Gamification sans notation",
      "Revues enseignantes",
      "Documentation pédagogique",
    ],
    examples: [
      { label: "Student Up — 156 compétences, 9 niveaux", href: "/projets/student-up" },
      { label: "Tuteur Milo — 3 paliers, jamais de note", href: "/projets/student-up" },
    ],
  },
];
