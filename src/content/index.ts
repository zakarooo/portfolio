import { site } from "./fr/site";
import { about, skillsPage } from "./fr/profile";
import { projects, featuredProjects, projectsBySlug, statusMeta } from "./fr/projects";
import { skillGroups } from "./fr/skills";
import { methodPage } from "./fr/method";
import { audiovisualPage } from "./fr/audiovisual";
import { projectsPage, notFoundPage } from "./fr/pages";

/**
 * Registre des langues.
 * Pour ajouter l'anglais : créer `src/content/en/` avec les mêmes exports,
 * puis enregistrer le dictionnaire ici et exposer les routes `/en`.
 * Les données structurées sont volontairement séparées du rendu.
 */
export const locales = ["fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const dictionaries = {
  fr: {
    site,
    home: site.home,
    contactPage: site.contactPage,
    about,
    skillsPage,
    projects,
    featuredProjects,
    projectsBySlug,
    statusMeta,
    skillGroups,
    methodPage,
    audiovisualPage,
    projectsPage,
    notFoundPage,
  },
} as const;

export function getContent(locale: Locale = defaultLocale) {
  return dictionaries[locale];
}

export const content = getContent("fr");
