export const projectsPage = {
  hero: {
    eyebrow: "Projets & réalisations",
    title: "Des produits réels,",
    titleAccent: "à leur stade réel.",
    intro:
      "Huit réalisations documentées : trois applications en production, deux démonstrateurs en ligne et trois prototypes. Pour chacune, le problème, l’architecture, les preuves et les limites.",
  },
  legend: {
    title: "Comment lire les statuts",
    items: [
      {
        status: "production",
        label: "En production",
        description: "Application déployée publiquement, parcours critiques testés et exploités.",
      },
      {
        status: "demo",
        label: "Démonstrateur en ligne",
        description: "Application accessible et fonctionnelle, sans validation complète de bout en bout ou sans parcours commercial.",
      },
      {
        status: "prototype",
        label: "Prototype",
        description: "Concept ou version locale démontrant une approche ; pas un produit commercialisé.",
      },
    ],
  },
  filters: {
    all: "Tous les projets",
    production: "En production",
    demo: "Démonstrateurs",
    prototype: "Prototypes",
  },
  detail: {
    breadcrumb: "Projets",
    context: "Contexte & problème",
    solution: "Objectif & solution",
    features: "Fonctionnalités clés",
    architecture: "Architecture technique",
    challenges: "Défis & arbitrages",
    results: "Résultats vérifiables",
    limits: "Limites & transparence",
    stack: "Technologies",
    role: "Rôle",
    period: "Période",
    maturity: "Stade de maturité",
    links: "Liens",
    summary: "Sommaire",
    next: "Projet suivant",
    allProjects: "Tous les projets",
    sourceNote: "Source & vérification",
    disclaimer: "Précision",
    noLinks: "Aucun lien public pour ce projet.",
    ctaTitle: "Un besoin proche de ces projets ?",
    ctaText: "Parlons de votre contexte, de vos contraintes et du niveau de fiabilité attendu.",
    ctaButton: "Me contacter",
  },
  closing: {
    title: "Chaque fiche dit aussi ce qui n’est pas encore prouvé.",
    text: "Un prototype n’est pas un produit commercialisé. Un démonstrateur n’est pas une production. Cette exigence de clarté fait partie du travail.",
  },
} as const;

export const notFoundPage = {
  eyebrow: "Erreur 404",
  title: "Cette page n’existe pas.",
  text: "Le lien est peut-être obsolète, ou la page a été déplacée. Revenez à l’accueil ou explorez les projets.",
  primary: { label: "Retour à l’accueil", href: "/" },
  secondary: { label: "Voir les projets", href: "/projets" },
} as const;
