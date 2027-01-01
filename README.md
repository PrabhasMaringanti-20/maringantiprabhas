# Maringanti Prabhas — Portfolio

The source of my personal site: one scrolling page (projects, about, experience,
recognition, contact) and one page per project with the problem, what I built, how it works and real screenshots.

**Live:** https://maringantiprabhas.vercel.app

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript, strict |
| Styling | Tailwind CSS v4 with CSS-variable tokens |
| Type | Clash Display and Satoshi, self-hosted as woff2 |
| Icons | Lucide paths and simple-icons brand marks, inlined |
| Hosting | Vercel |

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

> Don't run `npm run build` while `npm run dev` is running — they share `.next` and it
> corrupts into 500s. Stop the dev server first, or `rm -rf .next` to recover.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin. Feeds `sitemap.xml`, `robots.txt`, OpenGraph and the JSON-LD `Person` schema. Without it these fall back to `localhost:3000`. |

## How content is organised

All content is typed and lives in one place per concern:

- `src/data/projects.ts`: every project, its links, text and screenshots. The home page, the
  project pages and the sitemap are all built from it.
- `src/data/experience.ts`: roles, straight from the resume.
- `src/data/skills.ts`: grouped technologies, without proficiency scores.
- `src/data/credentials.ts`: education, award, certification.
- `src/lib/site.ts`: name, headline, intro, contact details, header links.

### Adding a project

1. Put its screenshots in `public/projects` as WebP.
2. Add an entry to `src/data/projects.ts`.
3. Add its card to `src/components/Projects.tsx` and its colour to `src/components/tones.ts`. A card
   without screens shows the path through the system instead.
4. Set `liveUrl` and `githubUrl` only when they are public.

## Design

Light page with one blue, and a colour of its own for each project, shared by its card and its page.
The opening shows real product screens in depth (`src/components/HeroStage.tsx`) that lean with the
mouse; buttons switch between three projects. Themes are CSS variables in `src/app/globals.css`, follow
the visitor's system and can be switched.

The layout is checked at 320, 360, 390, 768, 1024 and 1440 px with no sideways scroll, and every
link and button is at least 44 px. There is a skip link, visible focus and support for
reduced motion.

## Licence

Code is MIT. The written content, resume and screenshots are not.
