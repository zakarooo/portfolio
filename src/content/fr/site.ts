export const site = {
  name: "Basr Hicham",
  displayName: "Hicham Basr",
  initials: "HB",
  role: "AI Product Builder",
  roleLine: "Concepteur de solutions IA",
  email: "basrhicham@gmail.com",
  linkedin: "https://www.linkedin.com/in/basr-hicham",
  github: "https://github.com/zakarooo",
  location: "Paris / Île-de-France",
  mobility: "Île-de-France",
  availability: "À partir de février 2027",
  languages: "Français natif · Anglais B1",
  cvUrl: "/cv/CV_Hicham_Basr_AI_Product_Builder.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-vert-ten-va84w6b63v.vercel.app",
  seo: {
    title: "Basr Hicham — AI Product Builder | Concepteur de solutions IA",
    description:
      "Basr Hicham, AI Product Builder à Paris : conception et développement d’applications IA, d’agents intelligents et de produits full-stack, de l’idée à la mise en production.",
    keywords: [
      "Basr Hicham",
      "AI Product Builder",
      "Concepteur de solutions IA",
      "AI Agent Developer",
      "Développeur d’applications IA",
      "Agents intelligents",
      "Automatisation IA",
      "Développement Full-Stack",
      "Solutions numériques",
      "Production d’applications IA",
      "Next.js",
      "Mastra",
      "MCP",
      "PostgreSQL",
      "Neon",
    ],
  },
  nav: [
    { label: "Accueil", href: "/" },
    { label: "À propos", href: "/a-propos" },
    { label: "Compétences", href: "/competences" },
    { label: "Projets", href: "/projets" },
    { label: "Audiovisuel", href: "/audiovisuel" },
    { label: "Méthode", href: "/methode" },
  ],
  navCta: { label: "Contact", href: "/contact" },
  hero: {
    eyebrow: "AI Product Builder · Île-de-France",
    titleTop: "BASR",
    titleBottom: "Hicham",
    role: "AI Product Builder — Concepteur de solutions IA",
    quote:
      "De l’idée à la production : je transforme les possibilités de l’intelligence artificielle en applications concrètes et opérationnelles.",
    intro:
      "Je conçois et développe des applications intelligentes, des agents IA et des solutions numériques opérationnelles. De l’idée à la mise en production.",
    primaryCta: { label: "Découvrir mes projets", href: "/projets" },
    secondaryCta: { label: "Télécharger mon CV", href: "/cv/CV_Hicham_Basr_AI_Product_Builder.pdf" },
    system: {
      file: "system.map",
      badge: "En production",
      principle: "Le modèle propose. Le serveur décide.",
      principleNote:
        "Une règle d’architecture appliquée à Student Up : le tuteur IA commente, l’outil serveur vérifie.",
      nodes: [
        { step: "01", label: "Agent", value: "Mastra · tool calling typé" },
        { step: "02", label: "Outil", value: "checkAnswer() côté serveur" },
        { step: "03", label: "Vérité", value: "Moteur mathématique déterministe" },
        { step: "04", label: "Produit", value: "Next.js · PostgreSQL / Neon" },
      ],
      url: "student-up-pied.vercel.app",
    },
  },
  home: {
    stackLine: ["Next.js", "TypeScript", "Mastra", "MCP", "PostgreSQL / Neon", "Vercel"],
    positioning: {
      eyebrow: "01 — Positionnement",
      title: "Des produits IA qui tiennent debout une fois livrés.",
      lead:
        "Je ne livre pas des démos. Je construis des applications dont la vérité métier ne dépend pas de la bonne volonté d’un modèle.",
      paragraphs: [
        "Mon travail commence par une question simple : quelle est la vérité métier de ce produit, et où doit-elle vivre ? À partir de là, je définis le parcours, l’architecture, la part laissée à l’IA et celle qui doit rester déterministe.",
        "Je développe ensuite avec des agents de code, sans leur déléguer la responsabilité : specs, branches, tests, revues et documentation encadrent chaque étape. L’objectif n’est pas d’aller vite pour aller vite — c’est de pouvoir prouver ce qui fonctionne.",
      ],
      pillars: [
        {
          number: "A",
          title: "Concevoir",
          text: "Cadrer le besoin, les parcours et les règles métier avant de choisir un modèle ou un framework.",
        },
        {
          number: "B",
          title: "Construire",
          text: "Assembler l’interface, l’API, les données et les agents dans une architecture lisible et maintenable.",
        },
        {
          number: "C",
          title: "Prouver",
          text: "Tester, sécuriser, documenter et rendre les limites visibles. Un produit se juge à ses traces.",
        },
      ],
    },
    proof: {
      eyebrow: "Repères vérifiables",
      title: "Les chiffres qui ont une source.",
      note:
        "Indicateurs relevés dans les projets documentés et leurs dépôts (décembre 2026). Chaque fiche projet précise le périmètre et les limites.",
      metrics: [
        {
          value: "156",
          label: "compétences moteur",
          note: "Student Up — 156 générateurs déterministes",
        },
        {
          value: "1 500+",
          label: "tests automatisés",
          note: "Student Up — unitaires et intégration",
        },
        {
          value: "4",
          label: "langues, RTL inclus",
          note: "DroitSéjour — FR, IT, ES, AR",
        },
        {
          value: "2010",
          label: "image & récit",
          note: "Zak Prod — réalisation et production",
        },
      ],
    },
    projects: {
      eyebrow: "02 — Projets sélectionnés",
      title: "Des produits réels, à leur stade réel.",
      intro:
        "Deux applications en production, deux démonstrateurs en ligne, trois prototypes. Chaque fiche distingue ce qui est livré, testé et ce qui reste à valider.",
      cta: "Voir les 7 projets",
    },
    audiovisualTeaser: {
      eyebrow: "03 — Image & récit",
      title: "Un lieu de vie, trois témoignages, un tournage en 1h30 chrono.",
      text:
        "À la résidence Le Métropolis, à Chessy, j’ai tourné et réalisé un reportage sur l’habitat inclusif : trois interviews — un résident, une auxiliaire de vie et la chargée de mission — et des plans d’illustration captés sur le vif, sans perturber le quotidien des résidents.",
      cta: "Voir le reportage",
      visual: {
        code: "Reportage terrain · Chessy",
        badge: "1h30 chrono",
        overline: "Résidence",
        title: "Le Métropolis",
        accent: "L’habitat inclusif à Chessy.",
        stats: [
          { value: "1h30", label: "chrono sur le terrain" },
          { value: "3", label: "interviews" },
          { value: "11", label: "logements PMR" },
        ],
      },
    },
    methodTeaser: {
      eyebrow: "04 — Méthode",
      title: "Huit étapes. Une seule exigence : la traçabilité.",
      steps: [
        { number: "01", title: "Analyser", text: "Le besoin, les contraintes et les risques." },
        { number: "02", title: "Concevoir", text: "Le parcours, les règles et l’architecture." },
        { number: "03", title: "Construire", text: "Avec des agents, sous contrôle humain." },
        { number: "04", title: "Prouver", text: "Tests, sécurité, déploiement, amélioration." },
      ],
      cta: "Voir la méthode complète",
    },
    contactCta: {
      eyebrow: "05 — Contact",
      title: "Un produit à construire ?",
      titleAccent: "Parlons-en.",
      text:
        "Recrutement, mission ou collaboration : je réponds personnellement à chaque message. Mon CV détaillé est disponible en un clic.",
      primary: "M’écrire",
      secondary: "Télécharger mon CV",
    },
  },
  footer: {
    tagline:
      "AI Product Builder et concepteur de solutions IA. De l’idée à la mise en production.",
    columns: [
      {
        title: "Explorer",
        links: [
          { label: "À propos", href: "/a-propos" },
          { label: "Compétences", href: "/competences" },
          { label: "Projets", href: "/projets" },
          { label: "Audiovisuel", href: "/audiovisuel" },
        ],
      },
      {
        title: "Travailler ensemble",
        links: [
          { label: "Méthode", href: "/methode" },
          { label: "Contact", href: "/contact" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/basr-hicham" },
          { label: "GitHub", href: "https://github.com/zakarooo" },
        ],
      },
    ],
    legal:
      "Site personnel sans cookie publicitaire ni traceur. Les données envoyées via le formulaire servent uniquement à répondre au message.",
    builtWith: "Conçu et développé par Basr Hicham · Next.js, TypeScript, Tailwind CSS",
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Parlons de votre",
    titleAccent: "prochain produit.",
    intro:
      "Recrutement, mission, collaboration ou simple question : décrivez-moi le contexte et l’objectif. Je lis chaque message personnellement.",
    directTitle: "Coordonnées",
    directNote: "Coordonnées issues du CV et des profils professionnels validés.",
    formTitle: "Envoyer un message",
    formNote:
      "Les champs marqués d’un astérisque sont obligatoires. Aucun profil n’est créé, aucune donnée n’est revendue.",
    responseNote: "Réponse directe par e-mail.",
    availabilityLabel: "Disponibilité",
    locationLabel: "Localisation",
    mobilityLabel: "Mobilité",
    languagesLabel: "Langues",
    cvLabel: "CV complet",
    cvNote: "PDF · 1 page · version de décembre 2026",
    emailLabel: "E-mail",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
} as const;
