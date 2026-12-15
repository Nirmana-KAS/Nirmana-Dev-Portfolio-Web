import {
  siPython, siTypescript, siJavascript, siDart, siOpenjdk, siPhp, siPostgresql, siCplusplus, siC, siHtml5, siCss,
  siGnubash, siNextdotjs, siReact, siThreedotjs, siGsap, siTailwindcss, siVite, siD3, siFlutter, siFigma, siFastapi,
  siDotnet, siNodedotjs, siFastify, siFlask, siDjango, siSupabase, siMongodb, siMysql, siPrisma, siFirebase,
  siTensorflow, siNumpy, siPandas, siClaude, siOdoo, siQt, siDocker, siGithubactions, siVercel, siTurborepo, siPnpm,
  siVitest, siLinux, siKalilinux, siWebauthn, siJsonwebtokens, siOwasp, siGit, siGithub, siX, siGmail,
  type SimpleIcon,
} from "simple-icons";

const registry: Record<string, SimpleIcon> = {
  python: siPython, typescript: siTypescript, javascript: siJavascript, dart: siDart, openjdk: siOpenjdk, php: siPhp,
  postgresql: siPostgresql, cplusplus: siCplusplus, c: siC, html5: siHtml5, css: siCss, gnubash: siGnubash,
  nextdotjs: siNextdotjs, react: siReact, threedotjs: siThreedotjs, gsap: siGsap, tailwindcss: siTailwindcss, vite: siVite,
  d3: siD3, flutter: siFlutter, figma: siFigma, fastapi: siFastapi, dotnet: siDotnet, nodedotjs: siNodedotjs,
  fastify: siFastify, flask: siFlask, django: siDjango, supabase: siSupabase, mongodb: siMongodb, mysql: siMysql,
  prisma: siPrisma, firebase: siFirebase, tensorflow: siTensorflow, numpy: siNumpy, pandas: siPandas, claude: siClaude,
  odoo: siOdoo, qt: siQt, docker: siDocker, githubactions: siGithubactions, vercel: siVercel, turborepo: siTurborepo,
  pnpm: siPnpm, vitest: siVitest, linux: siLinux, kalilinux: siKalilinux, webauthn: siWebauthn,
  jsonwebtokens: siJsonwebtokens, owasp: siOwasp, git: siGit, github: siGithub, x: siX, gmail: siGmail,
};

/** LinkedIn is no longer shipped by simple-icons, so we keep its glyph locally. */
export const linkedinPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z";

export function getIcon(slug: string): SimpleIcon | undefined {
  return registry[slug];
}

/** Lift very dark brand colours so they stay visible on the dark UI. */
export function displayColor(hex: string): string {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (lum < 0.08) return "#e6edf3";
  if (lum < 0.38) {
    const k = 0.45;
    const mix = (v: number) => Math.round(v + (255 - v) * k);
    return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
  }
  return `#${hex}`;
}
