# Portfolio — Basr Hicham

Portfolio professionnel de **Basr Hicham**, AI Product Builder et concepteur de solutions IA.
Site vitrine multi-pages, éditorial et optimisé SEO, présentant le parcours, les compétences, huit projets documentés (avec leur stade réel et leurs limites) et le volet audiovisuel.

> **Positionnement :** « De l’idée à la production : je transforme les possibilités de l’intelligence artificielle en applications concrètes et opérationnelles. »

---

## Stack

- **Next.js 14** (App Router, rendu statique SSG) + **React 18** + **TypeScript**
- **Tailwind CSS 3** + design tokens CSS + polices locales (Geist Sans / Mono, Instrument Serif OFL)
- **lucide-react** + icônes de marque SVG inline
- **Vitest** pour les tests unitaires (validation du formulaire, intégrité du contenu)
- **API Route Next.js** pour le formulaire de contact : validation, anti-spam, rate limiting, envoi **Resend** avec repli `mailto:` prérempli
- **next/image** (AVIF/WebP), `sitemap.ts`, `robots.ts`, JSON-LD, Open Graph, en-têtes de sécurité
- Aucune base de données, aucun cookie publicitaire, aucun traceur

## Démarrage

```bash
npm ci
npm run dev        # http://localhost:3000
```

Copier les variables utiles dans `.env.local` (voir `docs/DEPLOYMENT.md`) :

```bash
NEXT_PUBLIC_SITE_URL=https://votre-domaine.fr
# Optionnel — active l'envoi automatique du formulaire :
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL=Portfolio <contact@votre-domaine.fr>
CONTACT_TO_EMAIL=basrhicham@gmail.com
```

Sans clé Resend, le formulaire valide les champs et propose un message prérempli dans le logiciel de messagerie du visiteur ; il n’affiche jamais de fausse confirmation.

## Scripts

| Commande | Description |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run typecheck` | Vérification TypeScript |
| `npm run lint` | ESLint / Next lint |
| `npm test` | Tests unitaires Vitest |
| `npm run test:watch` | Tests en mode watch |
| `npm run check` | `typecheck` + `lint` + `test` |

## Pages

| Route | Contenu |
|---|---|
| `/` | Accueil : hero, positionnement, preuves chiffrées, projets phares, audiovisuel, méthode, CTA |
| `/a-propos` | Récit, convictions, frise 1995–2026, formation, certifications, rôles cibles |
| `/competences` | 7 domaines avec exemples de projets + stack transverse |
| `/projets` | Liste filtrable par statut : production / démonstrateurs / prototypes |
| `/projets/[slug]` | 8 fiches détaillées : contexte, solution, architecture, défis, résultats, limites, liens |
| `/audiovisuel` | Reportage terrain « Résidence Le Métropolis : l’habitat inclusif à Chessy » (lecteur Google Drive, 1h30 chrono), déroulé en 4 chapitres, performance & compétences terrain, passerelle image → produit |
| `/methode` | 8 étapes (livrables + preuves) et 4 règles de gouvernance des agents |
| `/contact` | Coordonnées validées, CV, formulaire avec repli e-mail |
| `/sitemap.xml`, `/robots.txt`, `/og-image.png` | SEO et partage |

## Structure

```
src/
├── app/                  # Pages App Router, layout, SEO, API contact, icône, polices
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── ui/               # PageHero, SectionHeading, Reveal, ProjectCard, Blueprint, StatusPill…
│   ├── projects/         # ProjectsExplorer (filtre client)
│   └── contact/          # ContactForm
├── content/
│   ├── types.ts          # Types partagés
│   ├── fr/               # Contenus français : site, profile, projects, skills, method, audiovisual, pages
│   └── index.ts          # Registre de langues (architecture FR → EN)
└── lib/contact.ts        # Validation, construction d'e-mail, échappement, mailto
public/
├── cv/                   # Ancien CV (PDF)
├── images/projects/      # Captures WebP des projets
├── images/logo/          # Photo de profil utilisée comme logo
├── icon.png, og-image.png
docs/                     # Audit, stratégie, design, contenus, tests, déploiement
tests/                    # Tests Vitest (contact, intégrité du contenu)
```

Le contenu éditorial est séparé du rendu : pour mettre à jour un texte, un chiffre ou un projet, modifier les fichiers de `src/content/fr/`. L’ajout d’une version anglaise est décrit dans `docs/DEPLOYMENT.md`.

## Statuts des projets

| Projet | Statut |
|---|---|
| Student Up | En production |
| DroitSéjour | En production |
| Météo Orpin | En production (application Vercel + dépôt public + 8 routes API, 123 tests) |
| ECU Master Lab | Démonstrateur en ligne |
| Immobilier Éco-Report | Démonstrateur en ligne |
| Smart Bien Maroc | Prototype |
| MIHOB | Prototype |
| Vision Field Control | Prototype (non publié, sans affiliation à une marque existante) |

## Documentation

- [`docs/AUDIT.md`](docs/AUDIT.md) — inventaire documentaire, contrôles en ligne, incohérences et arbitrages
- [`docs/STRATEGY.md`](docs/STRATEGY.md) — positionnement, narration, architecture, SEO, gouvernance éditoriale
- [`docs/DESIGN.md`](docs/DESIGN.md) — direction artistique, palette, typographie, composants, accessibilité, médias
- [`docs/CONTENT_USED.md`](docs/CONTENT_USED.md) — traçabilité des contenus publiés, éléments écartés, restes à compléter
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — résultats TypeScript, lint, tests, build, API, navigateur, axe, SEO, sécurité
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — lancement, variables d’environnement, Resend, Vercel, mises à jour, version anglaise
- [`docs/PR_REPORT.md`](docs/PR_REPORT.md) — rapport de changements et description de Pull Request prête à ouvrir

## Gouvernance

- Développement réalisé sur la branche `feat/portfolio-v2`.
- `main` n’a pas été modifiée ; aucune fusion, aucun push, aucune Pull Request et aucun déploiement n’ont été effectués.
- Les documents sources, dépôts de projets et secrets éventuels situés hors du dépôt n’ont pas été modifiés ; aucun secret n’est présent dans le code ou les contenus.
- Les chiffres publiés sont sourcés et datés ; les éléments non prouvés ont été écartés ou explicitement signalés comme limites.
