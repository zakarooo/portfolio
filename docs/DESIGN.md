# Direction artistique et conception — Portfolio Basr Hicham

**Concept :** « Blueprint éditorial » — la précision d’un schéma d’architecture, la respiration d’un magazine, l’accent d’un geste créatif.

---

## 1. Intention

Le portfolio devait éviter deux écueils symétriques : le template « carte de visite » générique et le déluge d’effets 3D/dégradés violents typique des sites de développeurs. L’objectif était de faire ressentir une **personnalité de concepteur de produits** : structuré, calme, précis, avec une sensibilité image.

La direction retenue s’appuie sur :
- **un fond bleu nuit profond** comme salle de projection ;
- **de grands titres sans-serif resserrés** pour l’autorité ;
- **des accents serif italiques cyan** pour la voix créative et le récit ;
- **des étiquettes monospace** et des grilles fines façon plan technique ;
- **des sections papier** (blanc cassé) qui créent une respiration éditoriale et un contraste fort ;
- **des animations sobres** : apparition au scroll, léger flottement de la carte d’architecture, soulignés et translations de flèches. Aucune animation décorative lourde, aucun curseur personnalisé, aucune scène WebGL.

L’ancien portfolio (Three.js, GSAP, curseur custom) a été remplacé par une expérience plus rapide, plus accessible et plus lisible, mieux adaptée à un lectorat de recruteurs et de décideurs.

---

## 2. Palette

| Rôle | Couleur | Hex | Usage |
|---|---|---|---|
| Fond principal | Bleu nuit profond | `#05080f` | Body, hero, footer |
| Fond alterné | Nuit bleutée | `#080d18` | Sections secondaires |
| Surfaces | Panneau nuit | `#0b1220` / `#0f1728` | Cartes, barres de navigateur, lignes de code |
| Texte principal (sombre) | Blanc froid | `#f7f8fb` | Titres |
| Texte secondaire | Gris bleuté | `#95a0b5` | Paragraphes |
| Texte tertiaire | Graphite clair | `#7f8ca3` | Légendes, labels (contraste ≥ 4,5:1 sur les fonds nuit) |
| Papier | Blanc cassé | `#f2efe7` | Sections éditoriales claires |
| Encre | Noir bleuté | `#080b12` | Texte sur papier, boutons primaires |
| Accent principal | Cyan électrique | `#63e3f1` | Italiques serif, labels, liens actifs, focus |
| Accent secondaire | Bleu électrique | `#6c9cff` | Statut « démonstrateur », halos discrets |
| Succès | Vert menthe | `#62e6b2` | Statut « en production », validations |
| Vigilance | Ambre doux | `#f0b56d` | Statut « prototype », limites, repli formulaire |

Les statuts ne reposent jamais sur la couleur seule : ils combinent un point coloré, un libellé texte et un vocabulaire explicite.

---

## 3. Typographie

| Famille | Fichier | Rôle |
|---|---|---|
| **Geist Sans** (variable) | `src/app/fonts/GeistVF.woff` | Titres, textes d’interface, grands chiffres |
| **Geist Mono** (variable) | `src/app/fonts/GeistMonoVF.woff` | Labels, eyebrows, métadonnées, numéros d’étape, citations techniques |
| **Instrument Serif** (regular + italic, OFL) | `src/app/fonts/InstrumentSerif-*.ttf` | Accents italiques, mots-clés de promesse, citations, chiffres de section |

Principes :
- Titres `h1` : `clamp(2,65rem, 6,4vw, 5,4rem)` sur les pages internes ; jusqu’à `8,7rem` sur le hero d’accueil ; graisse 500, tracking négatif `-0,045em` à `-0,065em`, interlignage `0,92–1,04`.
- Accent serif : environ `1,1em`, italique, cyan, interlignage resserré.
- Corps : `15–17px`, interlignage `1,7–1,8`, largeur limitée à `65–70` caractères.
- Labels : `9–11px`, monospace, majuscules, tracking `0,16–0,22em`.
- Aucune police distante chargée à l’exécution ; aucun décalage de rendu.

---

## 4. Grille, rythme et mise en page

- **Conteneur :** `max-width: 1240px`, marges latérales `24px` (mobile), `40px` (tablette), `48px` (desktop).
- **Grille :** 12 colonnes sur desktop pour les héros de pages, les fiches projets et les sections éditoriales ; passages en 2 colonnes puis 1 colonne.
- **Rythme vertical :** sections `80px` (mobile) → `112px` (tablette) → `136px` (desktop).
- **Héros de pages internes :** `padding-top` 144–176px pour laisser respirer la navigation fixe, eyebrow, titre sur deux lignes (sans + serif), chapô, carte latérale contextuelle.
- **Fiches projets :** héros + visuel encadré « navigateur », puis corps 8 colonnes + colonne latérale 4 colonnes sticky (fiche projet + sommaire ancré).
- **Sections papier :** quadrillage très discret, cartes bordées à `1px`, titres encre, accents cyan assombris (`#0a6c78`) pour préserver le contraste.

---

## 5. Composants clés

| Composant | Fichier | Description |
|---|---|---|
| `Navbar` | `src/components/layout/Navbar.tsx` | Barre fixe transparente devenant opaque au scroll, lien actif souligné, CTA Contact, menu mobile plein écran (fermeture Échap, verrouillage du scroll, `aria-expanded`, `aria-controls`) |
| `Footer` | `src/components/layout/Footer.tsx` | Identité, tagline, navigation secondaire, mention de confidentialité, crédits |
| `PageHero` | `src/components/ui/PageHero.tsx` | Héros éditorial réutilisable avec aside optionnel |
| `SectionHeading` | `src/components/ui/SectionHeading.tsx` | Titre de section, accent serif, intro, variante claire |
| `Reveal` | `src/components/ui/Reveal.tsx` | Apparition douce au scroll via `IntersectionObserver`, délai paramétrable, respect de `prefers-reduced-motion`, fallback `noscript` |
| `StatusPill` | `src/components/ui/StatusPill.tsx` | Badge de statut (production / démonstrateur / prototype), fond nuit pour rester lisible sur les captures |
| `ProjectCard` | `src/components/ui/ProjectCard.tsx` | Carte projet : visuel ou blueprint, statut, catégorie, titre, résumé, stack, CTA |
| `ProjectBlueprint` | `src/components/ui/ProjectBlueprint.tsx` | Visuel de principe original pour les projets sans capture (Smart Bien Maroc, Vision Field Control, ECU) |
| `ArchitectureFlow` | `src/components/ui/ArchitectureFlow.tsx` | Schéma en couches textuel : label, titre, technologies |
| `CtaBand` | `src/components/ui/CtaBand.tsx` | Bandeau de conversion avec double CTA |
| `SmartLink` | `src/components/ui/SmartLink.tsx` | Lien interne Next.js ou externe sécurisé (`noopener noreferrer`) |
| `BrandIcons` | `src/components/ui/BrandIcons.tsx` | Icônes GitHub et LinkedIn en SVG inline (retirées de lucide) |
| `ProjectsExplorer` | `src/components/projects/ProjectsExplorer.tsx` | Filtre client par statut, compteurs, région `aria-live` |
| `ContactForm` | `src/components/contact/ContactForm.tsx` | Formulaire accessible, pot de miel, consentement, états envoi/succès/erreur, repli mailto prérempli |

### Carte `system.map` du hero
Élément signature de l’accueil : une fenêtre technique affichant la règle « Le modèle propose. Le serveur décide. », quatre nœuds (Agent → Outil → Vérité → Produit), l’URL de Student Up et la date de vérification. Elle matérialise le positionnement sans utiliser de fausse capture ou de photo.

---

## 6. Mouvement et micro-interactions

- **Entrée du hero :** `rise` 900ms, ease `cubic-bezier(0.16, 1, 0.3, 1)`, délais échelonnés de 80 à 500ms.
- **Carte d’architecture :** flottement vertical très lent (8s, ±8px).
- **Révélation au scroll :** opacité + translation 18px, 750ms, délais par index (70–120ms).
- **Cartes :** élévation `-4px`, bordure cyan et ombre douce au survol ; zoom d’image `1,025` sur 700ms.
- **Boutons :** translation `-1px`, inversion de couleur ; focus visible cyan 2px.
- **Point de statut :** pulsation discrète sur « En production ».
- **Réduction du mouvement :** toutes les animations et transitions sont neutralisées via `prefers-reduced-motion: reduce`.

Aucun son automatique, aucun carrousel automatique, aucun parallaxe coûteux.

---

## 7. Accessibilité

- Structure sémantique : `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, un seul `h1` par page, sauts de lien « Aller au contenu ».
- Contrastes : texte secondaire et tertiaire éclaircis pour dépasser 4,5:1 sur tous les fonds ; vérification axe-core sans violation WCAG A/AA sur 10 pages.
- Navigation clavier : liens d’évitement, focus visible, menu mobile fermable avec Échap, retour du scroll à la fermeture, `aria-expanded` / `aria-controls`.
- Formulaires : labels explicites, `required`, `autocomplete`, consentement, message d’erreur en `role="alert"`, succès en `role="status"`, pot de miel masqué aux technologies d’assistance.
- Médias : `alt` descriptifs, légendes, vidéo avec contrôles visibles, `playsInline`, sous-titre d’interface, dimensions explicites.
- Mouvement : respect de `prefers-reduced-motion`, contenu visible sans JavaScript grâce au fallback `noscript`.

---

## 8. Responsive

| Palier | Comportement |
|---|---|
| `< 640px` | Une colonne, hero nom en très grand mais sans débordement, métriques en 2 colonnes, cartes projets empilées, menu plein écran, filtres en retour à la ligne, formulaire pleine largeur, aucun défilement horizontal |
| `640–1023px` | Grilles 2 colonnes (projets, compétences, méthode), héros de pages sans aside ou aside en dessous |
| `1024–1279px` | Grilles 12 colonnes, colonne latérale sticky des fiches projets, navigation encore en menu burger |
| `≥ 1280px` | Navigation horizontale complète, hero 7/5 colonnes, grille de preuves 4 colonnes |

Vérifié sur 1440×900 et 390×844 : `scrollWidth === clientWidth` sur toutes les pages.

---

## 9. Sources et droits des médias

| Élément | Origine | Transformation | Mention |
|---|---|---|---|
| Captures Student Up, DroitSéjour, Immobilier Éco-Report | Sites publics du propriétaire | PNG 1440×1000 → WebP qualité 84 | Dates et URLs indiquées dans les fiches |
| Capture MIHOB | Export statique local `out/` du dépôt `mihob` | PNG → WebP | Mention « interface de démonstration, données fictives » |
| Reportage Résidence Le Métropolis | Fichier Google Drive fourni par le propriétaire (`1Zsqk3GK7p4DjgkXe-pLMx-1gEX2eRYsg`) | Façade click-to-play `DriveVideo` + iframe de prévisualisation Google Drive après clic | Page Audiovisuel et aperçu accueil ; la vidéo reste hébergée sur Google Drive |
| Polices Geist | Déjà présentes dans le dépôt | Conservées | Licence SIL OFL |
| Instrument Serif | Google Fonts (dépôt officiel) | Auto-hébergée, licence `InstrumentSerif-OFL.txt` incluse | SIL OFL |
| Photo de profil (logo, favicon, OG) | `DOSSIE PHOTO CV/WhatsApp Image 2026-11-27 at 16.48.51 (3).jpeg` | Recadrage portrait 3:4 pour le logo (WebP 360×480), cadre portrait 33×44 px dans la navbar et 36×48 px dans le footer, cadre portrait 168×224 intégré à l’icône PNG 256×256, miniature portrait 46×60 dans l’OG | Remplace le monogramme « HB » dans la navbar, le menu mobile, le footer, le favicon et l’image de partage |
| Ancien CV PDF | `DOSSIE PHOTO CV/cv python.odt` (script Python contenant l’ancien CV) | Régénéré en PDF A4 une page, sans la mention de localisation | Téléchargeable depuis le site |
| Blueprints Smart Bien Maroc, Vision Field Control, ECU | Création originale dans le code | SVG/CSS | Mention « schéma de principe » |

Aucune image générée n’est présentée comme une capture réelle. Aucune archive audiovisuelle absente n’est simulée.
