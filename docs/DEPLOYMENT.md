# Lancement, configuration et déploiement

## 1. Prérequis

- Node.js 20 LTS ou supérieur (testé avec Node 22.19)
- npm 10 ou supérieur
- Un compte Vercel pour le déploiement (optionnel)
- Un compte Resend + domaine d’envoi vérifié pour l’envoi automatique du formulaire (recommandé)

## 2. Installation et lancement local

```bash
npm ci
npm run dev
```

Ouvrir `http://localhost:3000`.

Commandes utiles :

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production (après build) |
| `npm run typecheck` | Vérification TypeScript |
| `npm run lint` | ESLint / Next lint |
| `npm test` | Tests unitaires Vitest |
| `npm run check` | typecheck + lint + tests |
| `npm run test:watch` | Tests en mode watch |

## 3. Variables d’environnement

Créer `.env.local` à la racine (jamais commité) :

```bash
# URL canonique publique du site, sans slash final
NEXT_PUBLIC_SITE_URL=https://votre-domaine.fr

# Formulaire de contact — Resend (recommandé en production)
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL=Portfolio <contact@votre-domaine.fr>
CONTACT_TO_EMAIL=basrhicham@gmail.com
```

| Variable | Obligatoire | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommandé | Base des URLs canoniques, Open Graph, sitemap, robots et JSON-LD. À défaut : URL Vercel de secours codée dans `src/content/fr/site.ts`. |
| `RESEND_API_KEY` | Pour l’envoi auto | Clé API Resend, utilisée uniquement côté serveur. |
| `CONTACT_FROM_EMAIL` | Pour l’envoi auto | Expéditeur vérifié dans Resend, par ex. `Portfolio <contact@votre-domaine.fr>`. Pour un test avant domaine vérifié : `Portfolio <onboarding@resend.dev>` (Resend n’autorise alors l’envoi que vers l’adresse du compte). |
| `CONTACT_TO_EMAIL` | Non | Destinataire des messages. Par défaut `basrhicham@gmail.com`. |

### Comportement du formulaire

1. **Si `RESEND_API_KEY` et `CONTACT_FROM_EMAIL` sont définis :** la route `POST /api/contact` valide le message, applique le rate limiting, puis envoie un e-mail texte + HTML via l’API Resend avec `reply_to` = e-mail du visiteur. Réponse `200 { ok: true, provider: "resend" }`.
2. **Si Resend n’est pas configuré :** réponse `503 { ok: false, code: "CONTACT_NOT_CONFIGURED", fallback: true, mailto }`. L’interface affiche un message transparent et un bouton **« Ouvrir dans mon logiciel de messagerie »** avec sujet et corps préremplis. Aucun message n’est perdu, aucune fausse confirmation n’est affichée.
3. **Si Resend échoue :** réponse `502 { ok: false, code: "CONTACT_DELIVERY_FAILED", fallback: true, mailto }`, même repli côté interface. L’erreur technique est journalisée côté serveur sans donnée personnelle.
4. **Rate limiting :** 5 requêtes / 15 minutes / IP (mémoire du processus). En cas de trafic élevé ou de serverless multi-instances, ajouter un limiteur partagé (Vercel KV / Upstash) si nécessaire.
5. **Anti-spam :** pot de miel caché `website`, validation stricte, limite de taille 20 Ko, échappement HTML.

### Test manuel après configuration Resend

1. Ouvrir `/contact`.
2. Envoyer un message depuis une adresse externe.
3. Vérifier la réception dans `CONTACT_TO_EMAIL` (et le dossier spam pour le premier envoi).
4. Répondre à l’e-mail : la réponse doit partir vers l’adresse du visiteur (`reply_to`).
5. En cas d’échec, vérifier les logs Vercel (`[contact] Resend failed: …`) et le domaine vérifié dans Resend.

## 4. Déploiement Vercel

> **Ne pas déployer sans autorisation explicite du propriétaire.**

1. Importer le dépôt `zakarooo/portfolio` dans Vercel (framework détecté : Next.js, build `npm run build`, installation `npm ci`).
2. Définir les variables d’environnement ci-dessus pour Production et Preview.
3. Déployer une **Preview** depuis la branche/PR, jamais directement depuis `main` sans validation.
4. Vérifier :
   - `/` et les 8 autres pages répondent 200 ;
   - `/sitemap.xml`, `/robots.txt`, `/og-image.png`, `/cv/CV_Hicham_Basr_AI_Product_Builder.pdf` ;
   - en-têtes de sécurité (CSP, HSTS, X-Frame-Options, etc.) ;
   - test réel du formulaire ;
   - lecture du reportage sur `/audiovisuel` (vérifier que le fichier Google Drive est partagé en « Tout le monde peut voir » et que le lecteur se lance après clic) ;
   - parcours mobile.
5. Fusionner et promouvoir en production uniquement après accord explicite.

### Domaines et SEO post-déploiement

- Connecter le domaine final, puis définir `NEXT_PUBLIC_SITE_URL` avec l’URL canonique (https, sans slash final) et redéployer.
- Déclarer le sitemap dans Google Search Console.
- Vérifier l’aperçu Open Graph (LinkedIn Post Inspector, opengraph.xyz, etc.).
- Mettre à jour la homepage du dépôt GitHub `zakarooo/portfolio` avec l’URL finale.

### Rollback

- Vercel conserve chaque déploiement : promouvoir le déploiement précédent en un clic.
- Les pages sont statiques et sans base de données : aucun rollback de données n’est nécessaire.
- Le formulaire ne stocke rien ; un changement de fournisseur e-mail est réversible via les variables d’environnement.

## 5. Mises à jour éditoriales

Tout le contenu est centralisé dans `src/content/fr/` :

| Fichier | Contenu |
|---|---|
| `site.ts` | Identité, contacts, SEO, navigation, textes de l’accueil, footer, page Contact |
| `profile.ts` | Page À propos (récit, convictions, timeline, faits, certifications), en-têtes et stack de la page Compétences |
| `projects.ts` | 7 fiches projets : statut, maturité, visuel, liens, stack, contexte, solution, fonctionnalités, architecture, défis, métriques, vérification, limites, avertissement |
| `skills.ts` | 7 groupes de compétences et exemples liés aux projets |
| `method.ts` | 8 étapes, livrables, preuves, gouvernance, outils, CTA |
| `audiovisual.ts` | Reportage Résidence Le Métropolis (liens Google Drive, fiche technique), 4 chapitres, performance terrain, compétences techniques, passerelle, archives |
| `pages.ts` | Textes des pages Projets, de la fiche projet et de la page 404 |

Ajouter un projet :
1. Ajouter une entrée typée `Project` dans `projects.ts` (le statut doit être `production`, `demo` ou `prototype`).
2. Si une capture est utilisée, placer un WebP dans `public/images/projects/` et renseigner `visual.src`, `alt`, `caption`.
3. Sinon, fournir un `visual.blueprint` avec un titre, un sous-titre et quatre cellules.
4. Mettre à jour les tests de répartition (`tests/content.test.ts`) si le nombre de projets par statut change.
5. Lancer `npm run check && npm run build`.

Mettre à jour le CV :
- Remplacer `public/cv/CV_Hicham_Basr_AI_Product_Builder.pdf` par la nouvelle version et mettre à jour la mention de version dans `site.ts` (`contactPage.cvNote`).

Mettre à jour les captures :
- Recapturer les sites à 1440×1000, convertir en WebP (qualité 84), remplacer le fichier dans `public/images/projects/` en conservant le même nom.

## 6. Ajout d’une version anglaise

L’architecture est prête :

1. Dupliquer `src/content/fr/` en `src/content/en/` et traduire les fichiers.
2. Enregistrer le dictionnaire dans `src/content/index.ts` (`locales = ["fr", "en"]`).
3. Créer les routes `/en`, `/en/about`, `/en/skills`, `/en/projects`, `/en/projects/[slug]`, `/en/audiovisual`, `/en/method`, `/en/contact` en réutilisant les composants et en passant la locale.
4. Ajouter les alternances `hreflang` dans `generateMetadata` et le sitemap.
5. Ajouter un sélecteur de langue dans la navigation.

## 7. Exploitation et maintenance

- **Sauvegarde :** le site est intégralement versionné dans Git ; aucune donnée n’est stockée en base.
- **Dépendances :** `npm audit` et mise à jour de Next.js/React à planifier ; React 19 / Next.js 16 pourront être envisagés ultérieurement avec campagne de tests dédiée.
- **Revue éditoriale trimestrielle :** vérifier les statuts, les chiffres datés, la disponibilité, les liens externes, le CV et les dépôts.
- **Surveillance :** aucune analytique n’est installée. Si une mesure d’audience est souhaitée, privilégier une solution sans cookie ni donnée personnelle et mettre à jour la mention du footer.
- **Accessibilité :** refaire un passage axe-core et un test clavier réel après toute modification de composant ; un audit lecteur d’écran humain (NVDA / VoiceOver) reste recommandé.
- **Sécurité :** ne jamais commiter `.env.local`, ne jamais exposer de clé dans `NEXT_PUBLIC_*`, faire tourner les secrets qui auraient été partagés dans des documents de projet.
