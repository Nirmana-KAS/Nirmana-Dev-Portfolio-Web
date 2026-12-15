# Nirmana — Developer Portfolio

Personal portfolio of **Shehan Nirmana**, software engineer from Sri Lanka (full stack · AI / ML · agentic AI · Odoo ERP · DevSecOps).

Built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Three Fiber**, **GSAP + ScrollTrigger**, **Lenis** and **Motion**.

## Highlights

| Feature | Where |
| --- | --- |
| WebGL "neural core": 14k-particle GLSL shader with noise displacement, cursor bulge and scroll dispersion | `src/components/three/NeuralCore.tsx` |
| Intro preloader with counter + name reveal (once per session) | `src/components/ui/Preloader.tsx` |
| Lenis smooth scroll synced to the GSAP ticker | `src/components/providers/SmoothScroll.tsx` |
| Pinned horizontal project gallery (GSAP `containerAnimation`) | `src/components/sections/Work.tsx` |
| Generative, animated project cover art — no screenshots needed | `src/components/sections/ProjectArt.tsx` |
| Live agent-trace terminal | `src/components/sections/Lab.tsx` |
| Scroll-scrubbed word reveal, split-text reveal, text scramble, count-up | `src/components/ui/TextFx.tsx` |
| Scroll-velocity marquee, magnetic buttons, custom cursor, spotlight cards | `src/components/ui/*` |
| `Ctrl/⌘ + K` command palette | `src/components/layout/CommandPalette.tsx` |
| SEO: metadata, JSON-LD, generated Open Graph image, sitemap, robots, manifest | `src/app/*` |

Accessibility: skip link, keyboard-friendly controls, `prefers-reduced-motion` respected everywhere (no smooth scroll, no cursor, instant reveals).

## Edit your content

All text, projects, experience and links live in **one file**: [`src/data/site.ts`](src/data/site.ts).
Change it and the whole site updates — no component edits needed.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

Requires Node.js 20.9 or newer.

## Deploy to Vercel

1. Push this folder to a GitHub repository (GitHub Desktop → **Publish repository**, or the commands below).
2. Go to [vercel.com/new](https://vercel.com/new), import the repository. Framework preset **Next.js** is detected automatically — no settings needed.
3. After the first deploy, add an environment variable **`NEXT_PUBLIC_SITE_URL`** = your live URL (e.g. `https://nirmana-dev.vercel.app`) and redeploy, so share previews, canonical URL and sitemap use the right domain.

```bash
git remote add origin https://github.com/Nirmana-KAS/Nirmana-Dev-Portfolio-Web.git
git branch -M main
git push -u origin main
```

## Structure

```
src/
  app/            layout, page, SEO routes (opengraph-image, sitemap, robots, manifest), 404
  components/
    layout/       Nav, CommandPalette
    providers/    SmoothScroll (Lenis + GSAP)
    sections/     Hero, About, Expertise, Work, Lab, Stack, Journey, Contact
    three/        NeuralCore (React Three Fiber + GLSL)
    ui/           Cursor, Magnetic, Preloader, TextFx, TechIcon, VelocityMarquee, SectionHeading
  data/site.ts    all content
  hooks/          intro state, media queries, live clock
  lib/icons.ts    brand icons (simple-icons)
```

© 2026 Shehan Nirmana
