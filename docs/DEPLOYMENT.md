# Deployment guide

From your computer to a live URL with **GitHub Desktop** and **Vercel**. Plan on about 10 minutes the first time. After that, every push deploys automatically.

---

## 1. Publish the repository with GitHub Desktop

1. Open **GitHub Desktop** → **File → Add local repository…**
2. Choose `Documents\GitHub\Nirmana-Dev-Portfolio-Web` → **Add repository**.
   The repo already has its first commit on the `main` branch.
3. Click **Publish repository** in the top bar.
   - Name: `Nirmana-Dev-Portfolio-Web`
   - Description: *Animated developer portfolio — Next.js 16, React Three Fiber, GSAP & Lenis.*
   - Untick **Keep this code private** if you want it public on your profile.
4. Click **Publish repository**. GitHub Actions runs **CI** (lint, typecheck, build) on the first push. You can follow it on the repo's **Actions** tab.

### Day-to-day updates
1. Edit files (usually only `src/data/site.ts`).
2. In GitHub Desktop, write a summary such as `content: add new project` and click **Commit to main**.
3. Click **Push origin**. Vercel redeploys within about a minute.

> Tip: for bigger changes, create a branch in GitHub Desktop (**Current branch → New branch**), push it and open a pull request. Vercel posts a **preview URL** on the PR before anything goes live.

---

## 2. Deploy on Vercel

1. Go to **https://vercel.com/new** and sign in with GitHub.
2. Under **Import Git Repository**, pick `Nirmana-Dev-Portfolio-Web`. If you don't see it, click **Adjust GitHub App Permissions** and give Vercel access to the repo.
3. Vercel reads `vercel.json` and detects **Next.js**, so leave every setting at its default:

   | Setting | Value |
   | --- | --- |
   | Framework preset | Next.js |
   | Root directory | `./` |
   | Install command | `npm ci` |
   | Build command | `npm run build` |
   | Node.js version | 22.x (Project → Settings → General) |

4. Click **Deploy**. When it finishes you'll get a URL such as `https://nirmana-dev-portfolio-web.vercel.app`.

### 2.1 Set the site URL (important)
1. Vercel → your project → **Settings → Environment Variables**.
2. Add `NEXT_PUBLIC_SITE_URL` = your live URL, with no trailing slash, e.g. `https://nirmana-dev.vercel.app`. Apply it to **Production** and **Preview**.
3. **Deployments → ⋯ → Redeploy**.
   This makes link previews (LinkedIn, WhatsApp, X), `sitemap.xml`, `robots.txt` and the canonical URL point at your real domain.

### 2.2 Pick a nicer `.vercel.app` name (optional)
**Settings → Domains → Edit** the default domain to something like `shehan-nirmana.vercel.app`, then update `NEXT_PUBLIC_SITE_URL` to match.

### 2.3 Custom domain (optional)
1. **Settings → Domains → Add** → e.g. `shehannirmana.dev`.
2. Add the DNS records Vercel shows at your domain registrar (an `A` record `76.76.21.21` for the root domain, or a `CNAME` to `cname.vercel-dns.com` for `www`).
3. HTTPS is issued automatically. Update `NEXT_PUBLIC_SITE_URL` and redeploy.

### 2.4 Analytics (optional)
**Analytics** and **Speed Insights** tabs → **Enable**. Both are free on the Hobby plan and need no code changes.

---

## 3. What is configured in this repo

| File | Purpose |
| --- | --- |
| `vercel.json` | Framework, install/build commands and security headers (HSTS, nosniff, frame-deny, referrer and permissions policy) |
| `.nvmrc` | Node 22, used by CI and local tools |
| `package.json → engines` | Node ≥ 20.9, the minimum Next.js 16 needs |
| `.env.example` | Documents `NEXT_PUBLIC_SITE_URL` |
| `.github/workflows/ci.yml` | Lint, typecheck and build on every push and PR |
| `.github/dependabot.yml` | Weekly grouped dependency updates |
| `src/app/opengraph-image.tsx` | Share image generated at build time |
| `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` | SEO and PWA metadata |

---

## 4. Troubleshooting

| Problem | Fix |
| --- | --- |
| Vercel build fails with `npm ci` lockfile error | Run `npm install` locally, commit the updated `package-lock.json`, push again. |
| Link preview shows the wrong URL | `NEXT_PUBLIC_SITE_URL` is missing or wrong. Fix it and **Redeploy** (env vars only apply to new builds). |
| Share image is stale on LinkedIn | Paste the URL into the LinkedIn Post Inspector to refresh its cache. |
| 3D hero is blank on an old device | WebGL is unavailable there. The rest of the page still works, and the hero shows a soft gradient instead. |
| Local `npm install` is slow | The folder is inside OneDrive, which syncs `node_modules`. Pause OneDrive syncing, or clone the repo to a folder outside OneDrive for development. |
| CI fails but Vercel succeeds | Open the **Actions** tab and run `npm run check` locally to see the same lint or type error. |

---

## 5. Local commands

```bash
npm install          # first time only
npm run dev          # http://localhost:3000
npm run check        # lint + typecheck + production build (same as CI)
npm start            # serve the production build
```
