<p align="center">
  <img width="100%" alt="Shehan Nirmana — animated developer portfolio built with Next.js 16, React Three Fiber and GSAP" src="./.github/assets/banner.svg" />
</p>

<p align="center">
  <a href="https://nirmana-dev.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/live%20demo-nirmana--dev.vercel.app-a78bfa?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0d1117" /></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-e6edf3?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=0d1117" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=0d1117" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=3178C6&labelColor=0d1117" />
</p>
<p align="center">
  <a href="../../actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Nirmana-KAS/Nirmana-Dev-Portfolio-Web/ci.yml?branch=main&style=flat-square&label=CI&logo=githubactions&logoColor=white&labelColor=161b22" /></a>
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-R3F-e6edf3?style=flat-square&logo=threedotjs&logoColor=white&labelColor=161b22" />
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-ScrollTrigger-0AE448?style=flat-square&logo=greensock&logoColor=0AE448&labelColor=161b22" />
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=38BDF8&labelColor=161b22" />
  <img alt="Lighthouse friendly" src="https://img.shields.io/badge/SEO-OG%20%C2%B7%20JSON--LD%20%C2%B7%20sitemap-22d3ee?style=flat-square&labelColor=161b22" />
</p>

<p align="center">
  <b>The personal portfolio of Shehan Nirmana</b>, a software engineer from Sri Lanka working across full stack, AI / ML, agentic AI, Odoo ERP and security.<br/>
  <sub>A particle-shader hero, scroll-driven storytelling and a component system built the way production software is.</sub>
</p>

<br/>

<img width="100%" alt="01 Live Preview" src="./.github/assets/h01.svg" />

<p align="center">
  <img width="100%" alt="Animated preview: preloader, WebGL hero, and scrolling through every section" src="./.github/assets/preview.webp" />
</p>

<table>
  <tr>
    <td width="50%"><img alt="Hero with portrait in front of the WebGL neural core" src="./.github/assets/screenshots/hero.webp" /><p align="center"><sub><b>Hero</b> · cut-out portrait with rim light in front of a 14k-particle GLSL core</sub></p></td>
    <td width="50%"><img alt="Particle portrait built from 24k WebGL points" src="./.github/assets/screenshots/about.webp" /><p align="center"><sub><b>About</b> · ~24k-point particle portrait sampled from a photo; repels the cursor, scans to the real photo</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img alt="Pinned horizontal work gallery" src="./.github/assets/screenshots/work.webp" /><p align="center"><sub><b>Work</b> · pinned horizontal gallery with generative cover art</sub></p></td>
    <td width="50%"><img alt="Contact section with full-body portrait" src="./.github/assets/screenshots/contact.webp" /><p align="center"><sub><b>Contact</b> · full-body figure with scroll parallax, live status tag and clock</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img alt="Expertise bento grid with live mini animations" src="./.github/assets/screenshots/expertise.webp" /><p align="center"><sub><b>Expertise</b> · bento grid, each card with its own live animation</sub></p></td>
    <td width="50%"><img alt="Agentic AI lab with streaming trace terminal" src="./.github/assets/screenshots/lab.webp" /><p align="center"><sub><b>Lab</b> · streaming agent trace terminal</sub></p></td>
  </tr>
  <tr>
    <td colspan="2"><img alt="Filterable tech stack grid" src="./.github/assets/screenshots/stack.webp" /><p align="center"><sub><b>Stack</b> · velocity marquees and filterable icon grid</sub></p></td>
  </tr>
</table>

<p align="center">
  <img width="88%" alt="Mobile layout: hero, work and lab" src="./.github/assets/screenshots/mobile.webp" />
  <br/><sub>Fully responsive. The particle count halves on small screens and every animation respects <code>prefers-reduced-motion</code>.</sub>
</p>

<br/>

<img width="100%" alt="02 Features" src="./.github/assets/h02.svg" />

<p align="center">
  <img width="100%" alt="Features: WebGL neural core, scroll choreography, pinned gallery, command palette, kinetic typography, SEO and a11y" src="./.github/assets/features.svg" />
</p>

<details>
<summary><b>Every interaction, in detail</b></summary>
<br/>

| Section | What happens | Built with |
| --- | --- | --- |
| **Preloader** | Counter `000 → 100`, letter-by-letter name reveal, curtain wipe. Once per session | Motion, `sessionStorage` |
| **Hero** | 14,000 points on a Fibonacci sphere displaced by 3D simplex noise; bulges toward the cursor, disperses on scroll, pauses off-screen. A transparent cut-out portrait stands in front with a silhouette-masked rim light, clip reveal and depth parallax | React Three Fiber, custom GLSL, CSS masks |
| **Particle portrait** | The photo is sampled pixel-by-pixel in the browser (~24k points); points swirl in from a cloud, scatter around the cursor and dissolve into the real photo with a scan reveal | Canvas `getImageData`, R3F orthographic camera, GLSL |
| **Role line** | Rotating roles decoded through random glyphs | `ScrambleText` |
| **Marquee** | Infinite text whose speed and skew follow scroll velocity | Motion `useVelocity` |
| **About** | Paragraph words light up as you scroll; counters tick up; `whoami` terminal | GSAP ScrollTrigger scrub |
| **Expertise** | 3D stacked layers, neural net with travelling signals, orbiting agent tools, streaming ERP rows, radar shield, CI pipeline | Motion, SVG |
| **Work** | Section pins and slides sideways; cards straighten as they enter; list rows reveal a floating preview that trails the cursor | GSAP `containerAnimation`, springs |
| **Lab** | Agent trace streams line by line, then loops with a new run id | Motion `AnimatePresence` |
| **Stack** | Two opposing logo marquees and a filterable grid with shared-layout tab pill | Motion `layoutId`, simple-icons |
| **Journey** | Timeline line draws with scroll; entries slide in from alternating sides | Motion `useScroll` |
| **Contact** | Full-body figure with scroll parallax and live status tag; magnetic buttons, copy-to-clipboard, outlined giant wordmark | Motion springs, `next/image` |
| **Global** | Lenis smooth scroll, custom cursor with labels, spotlight borders, film grain, scroll progress bar, `Ctrl / ⌘ + K` palette | Lenis, GSAP ticker |

</details>

<br/>

<img width="100%" alt="03 Tech Stack" src="./.github/assets/h03.svg" />

<p align="center">
  <img width="100%" alt="Tech stack" src="./.github/assets/stack.svg" />
</p>

<br/>

<img width="100%" alt="04 Getting Started" src="./.github/assets/h04.svg" />

```bash
# 1 · install (Node 20.9+; .nvmrc pins 22)
npm install

# 2 · run the dev server → http://localhost:3000
npm run dev

# 3 · same checks as CI: lint + typecheck + production build
npm run check
```

**Edit your content in one place:** [`src/data/site.ts`](src/data/site.ts) holds the profile, roles, stats, expertise, projects, stack, journey and links. Components only read from it.

**Change the photos:** replace the transparent PNGs in [`src/assets/photos/`](src/assets/photos) (`half-body.png` hero, `face.png` about, `full-body.png` contact, `og-portrait.png` share card) and the small `public/images/face-sample.png` (≈220 px wide) that the particle portrait samples. Keep the same file names.

| Script | Does |
| --- | --- |
| `npm run dev` | Turbopack dev server with fast refresh |
| `npm run build` | Production build (all routes prerendered static) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js + React 19 hook rules) |
| `npm run typecheck` | `tsc --noEmit` in strict mode |
| `npm run check` | All of the above, exactly what CI runs |

<br/>

<img width="100%" alt="05 Deploy" src="./.github/assets/h05.svg" />

<p align="center">
  <img width="100%" alt="Deploy flow: GitHub Desktop → GitHub → CI → Vercel → live" src="./.github/assets/deploy.svg" />
</p>

<p align="center">
  <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FNirmana-KAS%2FNirmana-Dev-Portfolio-Web&env=NEXT_PUBLIC_SITE_URL&envDescription=Public%20URL%20of%20the%20deployed%20site"><img alt="Deploy with Vercel" src="https://vercel.com/button" /></a>
</p>

1. **Publish** in GitHub Desktop: **File → Add local repository** → **Publish repository**.
2. **Import** the repo on [vercel.com/new](https://vercel.com/new). Next.js is detected from `vercel.json`, so no settings are needed.
3. **Set** `NEXT_PUBLIC_SITE_URL` to your live URL in *Settings → Environment Variables*, then **Redeploy**.
4. From then on: **commit → push → live**. Pull requests get their own preview URL.

📘 Full walkthrough with custom domain, analytics and troubleshooting: **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**

<details>
<summary><b>What ships with the repo for production</b></summary>
<br/>

| File | Purpose |
| --- | --- |
| [`vercel.json`](vercel.json) | Framework, install and build commands; security headers (HSTS, `nosniff`, frame-deny, referrer and permissions policy) |
| [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | Lint, typecheck and build on every push and PR |
| [`.github/dependabot.yml`](.github/dependabot.yml) | Weekly grouped dependency updates |
| [`.nvmrc`](.nvmrc) · `engines` | Node 22 / ≥ 20.9 |
| [`.env.example`](.env.example) | `NEXT_PUBLIC_SITE_URL` |
| `src/app/opengraph-image.tsx` | 1200×630 share image generated at build |
| `sitemap.ts` · `robots.ts` · `manifest.ts` | SEO and install metadata, JSON-LD `Person` schema in the layout |

</details>

<br/>

<img width="100%" alt="06 Project Structure" src="./.github/assets/h06.svg" />

```text
src/
├─ app/                     layout · page · opengraph-image · sitemap · robots · manifest · 404
├─ components/
│  ├─ layout/               Nav (active-section pill, hide on scroll) · CommandPalette (Ctrl/⌘ K)
│  ├─ providers/            SmoothScroll — Lenis driven by the GSAP ticker
│  ├─ sections/             Hero · About · Expertise · Work · Lab · Stack · Journey · Contact
│  ├─ three/                NeuralCore (particle sphere) · ParticlePortrait (photo → 24k points)
│  └─ ui/                   Cursor · Magnetic · Preloader · TextFx · TechIcon · VelocityMarquee
├─ assets/photos/           transparent cut-out portraits (optimised by next/image)
├─ data/site.ts             ← all content lives here
├─ hooks/                   intro state · media queries · live clock (useSyncExternalStore)
└─ lib/icons.ts             brand glyphs from simple-icons
```

<details>
<summary><b>Engineering notes</b></summary>
<br/>

- **Images**: portraits are static imports served through `next/image` (AVIF/WebP, responsive sizes, blur placeholders); the share image composites the portrait at build time.
- **Performance**: the WebGL canvas is code-split (`next/dynamic`, `ssr: false`), caps DPR at 1.75, renders only while visible and uses a seeded PRNG so geometry is built once. Fonts are self-hosted (no layout shift, no third-party requests).
- **Rendering**: Next.js 16 with Cache Components and Partial Prefetching. Every route is prerendered static and served from Vercel's edge.
- **Accessibility**: skip link, semantic landmarks, keyboard-operable palette and menus, visible focus rings, `aria-label`s on animated text, and reduced-motion support that disables smooth scroll, the custom cursor and reveal animations.
- **Code quality**: strict TypeScript, React 19 lint rules (no state updates during render or in effect bodies), and a CI gate on every push.

</details>

<br/>

<img width="100%" alt="footer" src="./.github/assets/footer.svg" />

<p align="center">
  <a href="https://github.com/Nirmana-KAS"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-Nirmana--KAS-161b22?style=flat-square&logo=github&logoColor=white" /></a>
  <a href="https://www.linkedin.com/in/shehan-nirmana"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-shehan--nirmana-161b22?style=flat-square&logo=linkedin&logoColor=0A66C2" /></a>
  <a href="mailto:shehanwarnasooriya@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-shehanwarnasooriya%40gmail.com-161b22?style=flat-square&logo=gmail&logoColor=EA4335" /></a>
</p>

<p align="center"><sub>Code is free to read and learn from. Personal content, name and branding © 2026 Shehan Nirmana.</sub></p>
