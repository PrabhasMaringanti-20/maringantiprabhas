# Maringanti Prabhas — Portfolio

The source of my personal site: one scrolling page (who I am, projects on a ring you can
spin, experience, recognition, contact) and one page per project with the problem, what I built, how it works and real screenshots.

**Live:** https://maringantiprabhas.vercel.app

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript, strict |
| Styling | Tailwind CSS v4 with CSS-variable tokens |
| Type | Satoshi, self-hosted as woff2 |
| Icons | Lucide paths, inlined |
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
- `src/lib/site.ts`: name, intro, contact details, header links.

### Adding a project

1. Put its screenshots in `public/projects` as WebP.
2. Add an entry to `src/data/projects.ts`. The ring shows projects in that order.
3. Give it a `cover`: the picture for the ring, and which part to keep when it is cropped. Without
   one the ring shows the project's name.
4. Set `liveUrl` and `githubUrl` only when they are public.

## Design

Black page, white type and no accent colour, so the only colour comes from the project screens.
Light is there for visitors who choose it. The ring (`src/components/Ring.tsx`) turns by swipe,
mouse, buttons or arrow keys, and every summary is in the page from the start. Both themes are CSS
variables in `src/app/globals.css`.

The layout is checked at 320, 360, 390, 768, 1024 and 1440 px with no sideways scroll, and every
link and button is at least 44 px. There is a skip link, visible focus and support for
reduced motion.

## Licence

Code is MIT. The written content, resume and screenshots are not.
