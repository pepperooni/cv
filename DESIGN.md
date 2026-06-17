# Design System

## Stack technique

- **Framework** : Astro (composants `.astro`)
- **CSS** : Tailwind CSS v3 + plugin `@tailwindcss/typography`
- **Typographies** : Inter (Google Fonts), poids 400, 500, 600, 700
- **Validation des donnees** : Zod (schemas dans `src/data/types.ts`)

---

## Palette de couleurs

### Primary (bleu)

Utilisee pour les actions principales, liens, accents et le hero.

| Token         | Hex       | Usage                                     |
| ------------- | --------- | ----------------------------------------- |
| `primary-50`  | `#eff6ff` | Hover fond bouton outline, fonds legers   |
| `primary-100` | `#dbeafe` | Badge primary, texte hero secondaire      |
| `primary-200` | `#bfdbfe` | Bordure badge primary                     |
| `primary-500` | `#3b82f6` | Focus ring                                |
| `primary-600` | `#2563eb` | Boutons, liens, timeline dot, theme-color |
| `primary-700` | `#1d4ed8` | Hover bouton primary, gradient hero       |
| `primary-800` | `#1e40af` | Gradient hero (fin)                       |

### Secondary (slate)

Utilisee pour le texte, les fonds neutres, les bordures et le footer.

| Token           | Hex       | Usage                                                            |
| --------------- | --------- | ---------------------------------------------------------------- |
| `secondary-50`  | `#f8fafc` | Fond section alternee (gray)                                     |
| `secondary-100` | `#f1f5f9` | Badge secondary fond                                             |
| `secondary-200` | `#e2e8f0` | Bordures, bouton secondary, fond bouton secondary, timeline line |
| `secondary-300` | `#cbd5e1` | Hover bouton secondary, texte footer secondaire                  |
| `secondary-600` | `#475569` | Texte date/lieu, texte print lien                                |
| `secondary-700` | `#334155` | Texte corps, liens navigation                                    |
| `secondary-900` | `#0f172a` | Titres, texte principal, nom header                              |
| `secondary-950` | `#020617` | Noir profond                                                     |

### Couleurs semantiques

| Couleur         | Fond        | Texte       | Bordure     | Usage        |
| --------------- | ----------- | ----------- | ----------- | ------------ |
| Success (green) | `green-100` | `green-800` | `green-200` | Badge succes |
| Warning (amber) | `amber-100` | `amber-800` | `amber-200` | Badge alerte |

---

## Typographie

Police principale : **Inter** avec fallback systeme (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `Arial`, `sans-serif`).

### Echelle typographique

| Element | Mobile            | Tablette (`md`)   | Desktop (`lg`)    | Poids           |
| ------- | ----------------- | ----------------- | ----------------- | --------------- |
| `h1`    | `text-3xl` (30px) | `text-4xl` (36px) | `text-5xl` (48px) | `font-semibold` |
| `h2`    | `text-2xl` (24px) | `text-3xl` (30px) | `text-4xl` (36px) | `font-semibold` |
| `h3`    | `text-xl` (20px)  | `text-2xl` (24px) | —                 | `font-semibold` |
| `h4`    | `text-lg` (18px)  | `text-xl` (20px)  | —                 | `font-semibold` |
| Prose   | Defaut            | Defaut            | Defaut            | `font-normal`   |

Le plugin `@tailwindcss/typography` gere le rendu prose avec `line-height: 1.6` et `color: #1e293b`.

---

## Composants UI

### Button (`src/components/ui/Button.astro`)

Rendu comme `<a>` si `href` est fourni, sinon `<button>`.

| Prop      | Type                                    | Defaut      |
| --------- | --------------------------------------- | ----------- |
| `variant` | `'primary' \| 'secondary' \| 'outline'` | `'primary'` |
| `href`    | `string?`                               | —           |
| `class`   | `string?`                               | `''`        |
| `type`    | `'button' \| 'submit' \| 'reset'`       | `'button'`  |

**Styles communs** : `inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2`

| Variant     | Fond                                        | Texte                | Hover              | Focus ring      |
| ----------- | ------------------------------------------- | -------------------- | ------------------ | --------------- |
| `primary`   | `bg-primary-600`                            | `text-white`         | `bg-primary-700`   | `primary-500`   |
| `secondary` | `bg-secondary-200`                          | `text-secondary-900` | `bg-secondary-300` | `secondary-500` |
| `outline`   | transparent + `border-2 border-primary-600` | `text-primary-600`   | `bg-primary-50`    | `primary-500`   |

### Card (`src/components/ui/Card.astro`)

| Prop    | Type       | Defaut  |
| ------- | ---------- | ------- |
| `class` | `string?`  | `''`    |
| `hover` | `boolean?` | `false` |

**Style** : `bg-white border border-secondary-200 rounded-lg p-6`
Avec `hover: true` : ajoute `transition-shadow duration-200 hover:shadow-lg`

### Badge (`src/components/ui/Badge.astro`)

| Prop      | Type                                                 | Defaut        |
| --------- | ---------------------------------------------------- | ------------- |
| `variant` | `'primary' \| 'secondary' \| 'success' \| 'warning'` | `'secondary'` |
| `class`   | `string?`                                            | `''`          |

**Style commun** : `inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border`

### Section (`src/components/ui/Section.astro`)

| Prop         | Type                | Defaut    |
| ------------ | ------------------- | --------- |
| `id`         | `string?`           | —         |
| `class`      | `string?`           | `''`      |
| `background` | `'white' \| 'gray'` | `'white'` |

Utilise la classe utilitaire `.section-container` : `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20`

### TimelineItem (`src/components/ui/TimelineItem.astro`)

| Prop       | Type       | Defaut  |
| ---------- | ---------- | ------- |
| `title`    | `string`   | —       |
| `subtitle` | `string`   | —       |
| `date`     | `string`   | —       |
| `location` | `string?`  | —       |
| `isLast`   | `boolean?` | `false` |

Affiche un point `primary-600` avec un trait vertical `secondary-200` entre les items. Le dernier element (`isLast`) n'a pas de trait.

---

## Composants structurels

### Layouts

| Layout       | Fichier                        | Description                                                           |
| ------------ | ------------------------------ | --------------------------------------------------------------------- |
| `BaseLayout` | `src/layouts/BaseLayout.astro` | Layout racine avec `<head>`, SEO, Open Graph, JSON-LD, Header, Footer |
| `CVLayout`   | `src/layouts/CVLayout.astro`   | Etend `BaseLayout`, ajoute une barre d'impression PDF                 |

### Common

| Composant    | Fichier                                  | Description                                                        |
| ------------ | ---------------------------------------- | ------------------------------------------------------------------ |
| `Header`     | `src/components/common/Header.astro`     | Barre sticky, logo texte + navigation desktop                      |
| `Navigation` | `src/components/common/Navigation.astro` | Liens de navigation avec etat actif (bordure bottom `primary-600`) |
| `Footer`     | `src/components/common/Footer.astro`     | Fond `secondary-900`, copyright + icones sociales SVG              |

### Sections

| Composant           | Fichier                                           | Description                                                       |
| ------------------- | ------------------------------------------------- | ----------------------------------------------------------------- |
| `Hero`              | `src/components/sections/Hero.astro`              | Gradient `primary-600` -> `primary-800`, nom, titre, contact, CTA |
| `About`             | `src/components/sections/About.astro`             | Section resume                                                    |
| `ExperienceSection` | `src/components/sections/ExperienceSection.astro` | Timeline des experiences                                          |
| `EducationSection`  | `src/components/sections/EducationSection.astro`  | Timeline de la formation                                          |
| `SkillsSection`     | `src/components/sections/SkillsSection.astro`     | Grille de competences par categorie                               |
| `ProjectsSection`   | `src/components/sections/ProjectsSection.astro`   | Grille de projets en cards                                        |

---

## Classes utilitaires globales

Definies dans `src/styles/globals.css` via `@layer components` :

| Classe               | Definition                                                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.btn`               | `inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2` |
| `.btn-primary`       | `bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500`                                                                                       |
| `.btn-secondary`     | `bg-secondary-200 text-secondary-900 hover:bg-secondary-300 focus:ring-secondary-500`                                                                         |
| `.btn-outline`       | `border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500`                                                                     |
| `.section-container` | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20`                                                                                              |
| `.card`              | `bg-white border border-secondary-200 rounded-lg p-6 transition-shadow duration-200 hover:shadow-lg`                                                          |

---

## Styles d'impression

Actives via `@media print` dans `globals.css`. Le layout `CVLayout` fournit un bouton "Download PDF" (`window.print()`).

Comportement :

- Masquage de `nav`, `button`, `.no-print`, `[data-print="hide"]`
- Suppression des transitions et animations
- Les liens externes affichent leur URL entre parentheses
- Fonds colores rendus transparents
- `page-break-inside: avoid` sur les sections, images, tableaux
- Marges de page : `0.5in`, format `letter`

---

## Icones

Les icones sont des SVG inline (pas de bibliotheque externe). Taille standard : `w-5 h-5` (20px) pour le contenu, `w-6 h-6` (24px) pour le footer et la navigation mobile. Couleur via `currentColor` (`fill` ou `stroke`).

---

## Responsive

Le systeme suit une approche **mobile-first** avec les breakpoints Tailwind par defaut :

| Breakpoint | Largeur min | Usage principal                                                       |
| ---------- | ----------- | --------------------------------------------------------------------- |
| (defaut)   | 0px         | Layout colonne unique, texte plus petit                               |
| `sm`       | 640px       | Padding lateral elargi (`px-6`)                                       |
| `md`       | 768px       | Navigation visible, tailles de texte intermediaires, layouts flex row |
| `lg`       | 1024px      | Tailles de texte maximales, padding large (`px-8`)                    |

Largeur maximale du contenu : `max-w-7xl` (80rem / 1280px).

---

## Donnees

Les donnees du CV sont centralisees dans `src/data/cv.ts` et validees par des schemas Zod (`src/data/types.ts`). La configuration du site (meta, navigation, liens sociaux) est dans `src/data/config.ts`.
