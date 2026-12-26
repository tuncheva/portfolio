# Tina Tuncheva — Cosmic Portfolio

A bento start screen in front of the stars. From it you warp into each project's own
galaxy, or take the long way: a scroll-driven journey from education to internship to
junior developer, with every project as a constellation waypoint.

## Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS v4** (palette defined in `src/app/globals.css` under `@theme`)
- **GSAP + ScrollTrigger** — pinned project chapters, constellation line-drawing, timeline river, tiles that unfold on scroll
- **Framer Motion** — section headings, skills map, design viewers
- **React Three Fiber** — GPU starfield with scroll parallax (2D canvas fallback when WebGL is unavailable)

## Run it

```bash
pnpm install
pnpm dev
```

## Edit your content (no code archaeology needed)

| What                     | Where                                        |
| ------------------------ | -------------------------------------------- |
| Name, tagline, email, CV | `src/data/site.ts`                           |
| Timeline & projects      | `src/data/timeline.ts`                       |
| Project galaxies (`/projects/<id>`) | `src/data/galaxies.ts` — text, colour, spiral shape, screenshots |
| Skills map               | `src/data/skills.ts`                         |
| About page (bio, strengths, certificates) | `src/data/about.ts` + `src/data/site.ts` (`portrait`) |
| Colors                   | `src/app/globals.css` (`@theme` block)       |
| Constellation drawings   | `src/components/timeline/constellations/`    |

## Your photo

The About page shows `public/images/portrait.svg` (a placeholder). Drop your
real photo into `public/images/` and point `portrait` in `src/data/site.ts`
at it (e.g. `/images/portrait.jpg`). Square images look best.

## CV

The CV links download `public/cv/tina-tuncheva-cv.pdf` (English) and
`public/cv/tina-tuncheva-cv-bg.pdf` (Bulgarian). To update a CV, replace its
PDF and keep the filename.

## Accessibility & performance

- `prefers-reduced-motion` disables pinning, twinkling, shooting stars and the
  cursor trail; content appears with gentle fades instead.
- Particle counts scale down automatically on small screens / low-memory devices.
- The comet cursor only runs on fine-pointer (mouse) devices.

## Publishing

Every push to `dev` publishes the site to https://tuncheva.github.io/portfolio/ through `.github/workflows/pages.yml`. GitHub Pages serves plain files, so that build exports the site and `scripts/pages-images.mjs` adds the smaller copies of the photos. Without `PAGES_BASE_PATH` the project builds as a regular Next.js app.
