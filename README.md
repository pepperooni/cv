# Curriculum Vitae

A static, print-ready personal CV/portfolio site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Features

- **Two pages** : landing page with highlights (`/`) and full CV (`/cv`)
- **Print / PDF export** : optimised print stylesheet, one-click PDF download from the CV page
- **SEO** : Open Graph, Twitter Cards, canonical URLs, JSON-LD structured data (`Person` schema)
- **Sitemap** : auto-generated via `@astrojs/sitemap`
- **Data-driven** : all CV content lives in `src/data/cv.ts`, validated at build time with Zod
- **Fully static** : zero client-side JS, pre-rendered HTML

## Prerequisites

- Node.js **>= 22.12.0**

## Getting started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4321)
npm run dev

# Production build
npm run build

# Preview the production build locally
npm run preview
```

The phone number is left out of the public build. For a private PDF that includes it, build with `CV_SHOW_PHONE=true npm run build && npm run preview`, then print `/fr/cv` or `/en/cv`.

## Project structure

```
src/
├── components/
│   ├── common/          # Header, Footer, Navigation
│   ├── sections/        # Hero, About, Experience, Education, Skills, Projects
│   └── ui/              # Button, Card, Badge, Section, TimelineItem
├── data/
│   ├── config.ts        # Site metadata, navigation, social links
│   ├── cv.ts            # CV content (experience, education, skills, projects)
│   └── types.ts         # Zod schemas & TypeScript types
├── layouts/
│   ├── BaseLayout.astro # Root layout (head, SEO, header, footer)
│   └── CVLayout.astro   # CV layout (extends Base, adds print bar)
├── pages/
│   ├── index.astro      # Landing page
│   ├── cv.astro         # Full CV page
│   └── 404.astro        # Not found
├── styles/
│   └── globals.css      # Tailwind directives, base styles, print styles
└── utils/
    └── seo.ts           # SEO tag & JSON-LD helpers
```

## Customisation

### Content

Edit `src/data/cv.ts` to replace the placeholder data with your own experience, education, skills, and projects. The file is validated against Zod schemas defined in `src/data/types.ts` so TypeScript will catch any structural errors.

### Site metadata

Update `src/data/config.ts` to set your name, site URL, description, social links, and navigation items.

### Domain

Set your production URL in two places:

1. `astro.config.mjs` &rarr; `site`
2. `src/data/config.ts` &rarr; `siteConfig.siteUrl`

## Scripts

| Command                | Description                    |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Start dev server               |
| `npm run build`        | Build for production           |
| `npm run preview`      | Preview production build       |
| `npm run lint`         | Run ESLint                     |
| `npm run lint:fix`     | Run ESLint with auto-fix       |
| `npm run format`       | Format all files with Prettier |
| `npm run format:check` | Check formatting               |
| `npm run type-check`   | Run Astro type checking        |

## Tech stack

| Tool                       | Role                    |
| -------------------------- | ----------------------- |
| Astro 6                    | Static site framework   |
| Tailwind CSS 3             | Utility-first CSS       |
| @tailwindcss/typography    | Prose styling           |
| Zod 4                      | Runtime data validation |
| ESLint + typescript-eslint | Linting                 |
| Prettier                   | Code formatting         |
| Husky + lint-staged        | Pre-commit hooks        |

## Design system

See [DESIGN.md](./DESIGN.md) for the full design system documentation (colours, typography, components, print styles).

## License

MIT
