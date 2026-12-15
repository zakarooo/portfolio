import type { GalleryItem } from "../types";

export const audiovisualPage = {
  hero: {
    eyebrow: "Audiovisuel & création",
    title: "Raconter. Cadrer.",
    titleAccent: "Faire ressentir.",
    intro:
      "Depuis mai 2010, je réalise et produis des contenus audiovisuels avec Zak Prod. Le cadre, la lumière, le rythme et la production sont devenus une seconde grammaire pour concevoir des produits numériques.",
  },
  film: {
    eyebrow: "Film promotionnel",
    title: "Student Up — « Les maths deviennent une aventure »",
    year: "2026",
    format: "Vertical 9:16 · 54 s · 1080 × 1920",
    roles: "Direction artistique, motion design, montage, voix et mix",
    description:
      "Film de lancement de Student Up conçu pour les réseaux sociaux : un hook sur la difficulté, une bascule vers l’univers cosmique du produit, puis une démonstration rythmée par la progression de l’élève. Images, voix off, musique, transitions et sound design sont assemblés dans un pipeline de production local.",
    context:
      "Le film réutilise les assets réels du projet (interface, mascotte Milo, palette cosmic midnight) et une voix de synthèse française. Il illustre la même exigence que le produit : chaque plan sert le récit, aucun effet n’est là pour lui-même.",
    credit:
      "Production : Basr Hicham / Student Up · Pipeline motion & montage : scripts Python et FFmpeg · Voix : synthèse SAPI fr-FR.",
    video: "/media/student-up/student-up-promo.mp4",
    poster: "/media/student-up/05-final.webp",
    cta: { label: "Voir la fiche Student Up", href: "/projets/student-up" },
  },
  galleryTitle: {
    eyebrow: "Galerie",
    title: "Images du film.",
    note: "Cinq arrêts sur image extraits du film promotionnel Student Up. Aucune image générée n’est présentée comme une capture du produit.",
  },
  gallery: [
    {
      src: "/media/student-up/01-hook.webp",
      alt: "Ouverture cosmique du film Student Up avec le texte « Et si apprendre devenait une aventure ? »",
      caption: "01 — Hook : « Et si apprendre devenait une aventure ? »",
      width: 720,
      height: 1280,
    },
    {
      src: "/media/student-up/02-interface.webp",
      alt: "Séquence du film montrant la carte de l’interface Student Up",
      caption: "02 — L’interface produit mise en scène",
      width: 720,
      height: 1280,
    },
    {
      src: "/media/student-up/03-milo.webp",
      alt: "Milo, le renard mascotte de Student Up, dans une séquence du film",
      caption: "03 — Milo, le compagnon d’apprentissage",
      width: 720,
      height: 1280,
    },
    {
      src: "/media/student-up/04-progression.webp",
      alt: "Séquence de progression et de montée de niveau dans le film Student Up",
      caption: "04 — Progression et récompense",
      width: 720,
      height: 1280,
    },
    {
      src: "/media/student-up/05-final.webp",
      alt: "Carton final du film Student Up avec la signature « Apprendre. Comprendre. Progresser. »",
      caption: "05 — Signature finale",
      width: 720,
      height: 1280,
    },
  ] satisfies GalleryItem[],
  craftsTitle: {
    eyebrow: "Savoir-faire",
    title: "Ce que la caméra m’a appris à tenir.",
  },
  crafts: [
    {
      number: "01",
      title: "Réalisation & direction de projet",
      text: "Porté par une intention, un récit et des contraintes de production. De la conception à la livraison finale.",
    },
    {
      number: "02",
      title: "Prise de vue, cadrage & composition",
      text: "Choisir ce qui entre dans le cadre — et surtout ce qui en sort. Hiérarchiser l’information en un regard.",
    },
    {
      number: "03",
      title: "Lumière & direction artistique",
      text: "Révéler la matière, créer l’ambiance et guider l’attention sans surcharger l’image.",
    },
    {
      number: "04",
      title: "Montage & rythme",
      text: "Ordonner les séquences, couper ce qui ne sert pas, construire une progression lisible.",
    },
    {
      number: "05",
      title: "Postproduction & motion design",
      text: "Étalonnage, habillage graphique, mouvement et sound design au service du message.",
    },
    {
      number: "06",
      title: "Direction de production",
      text: "Budget, délais, dépendances, équipe : transformer une idée en livrable dans les temps.",
    },
  ],
  bridge: {
    eyebrow: "Du plateau au produit",
    title: "La même grammaire, un autre matériau.",
    rows: [
      { from: "Cadrage", to: "Cadrage du besoin", text: "Décider ce qui compte et ce qui reste hors périmètre." },
      { from: "Montage", to: "Architecture", text: "Ordonner les dépendances pour que l’ensemble tienne debout." },
      { from: "Lumière", to: "Hiérarchie visuelle", text: "Rendre l’essentiel évident, sans bruit inutile." },
      { from: "Production", to: "Mise en production", text: "Livrer, tracer, anticiper les aléas et tenir la qualité." },
    ],
  },
  archive: {
    title: "Archives professionnelles",
    text:
      "Les réalisations audiovisuelles historiques de Zak Prod — films, publicités, clips, documentaires et interviews — ne sont pas versées dans ce dossier public. Une sélection est disponible sur demande, notamment pour un entretien ou une présentation de projet.",
    note: "Expérience déclarée : réalisateur audiovisuel, monteur et directeur de production, Zak Prod, mai 2010 – aujourd’hui (CV v5).",
    cta: { label: "Demander les archives", href: "/contact" },
  },
} as const;
