/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update text, projects, experience or links.
 */

export const site = {
  name: "Shehan Nirmana",
  handle: "Nirmana-KAS",
  role: "Software Engineer",
  tagline: "Full Stack · AI / ML · Agentic AI · ERP · DevSecOps",
  location: "Colombo, Sri Lanka",
  timeZone: "Asia/Colombo",
  email: "shehanwarnasooriya@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nirmana-dev.vercel.app",
  description:
    "Shehan Nirmana — software engineer from Sri Lanka building full-stack products, agentic AI systems, Odoo ERP automations and secure platforms.",
  available: true,
  socials: [
    { label: "GitHub", href: "https://github.com/Nirmana-KAS", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shehan-nirmana", icon: "linkedin" },
    { label: "X", href: "https://x.com/nirmana_shehan", icon: "x" },
    { label: "Email", href: "mailto:shehanwarnasooriya@gmail.com", icon: "mail" },
  ],
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "stack", label: "Stack" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export const roles = [
  "full-stack products",
  "agentic AI systems",
  "ML vision models",
  "Odoo ERP automations",
  "secure web platforms",
];

export const about = {
  statement:
    "I'm a software engineer who turns messy, real-world problems into fast, secure and beautifully crafted systems — from a computer-vision model that grades sapphires, to ERP pipelines that decode a hundred thousand products, to 3D web experiences people remember.",
  stats: [
    { value: 39, suffix: "", label: "repositories" },
    { value: 15, suffix: "+", label: "shipped products" },
    { value: 190, suffix: "+", label: "production deploys" },
    { value: 10, suffix: "+", label: "ERP data tools" },
  ],
  whoami: [
    ["degree", "BSc (Hons) Computer Science"],
    ["class", "Second Upper Division"],
    ["school", "NSBM Green University"],
    ["focus", "agentic-ai · ml · full-stack · erp"],
    ["status", "open to work · freelance"],
  ] as [string, string][],
};

export type Expertise = {
  key: "fullstack" | "ai" | "agents" | "erp" | "security" | "devops";
  title: string;
  blurb: string;
  tags: string[];
};

export const expertise: Expertise[] = [
  {
    key: "fullstack",
    title: "Full Stack Engineering",
    blurb: "Type-safe web and mobile products, from database schema to pixel-perfect, animated interfaces.",
    tags: ["Next.js", "React", "Flutter", "FastAPI", "ASP.NET"],
  },
  {
    key: "ai",
    title: "AI / Machine Learning",
    blurb: "Computer-vision models with calibrated confidence, uncertainty and explainability built in.",
    tags: ["TensorFlow", "EfficientNet", "Grad-CAM"],
  },
  {
    key: "agents",
    title: "Agentic AI",
    blurb: "Goal-driven LLM agents that plan, retrieve, call tools and check their own work.",
    tags: ["LLM agents", "RAG", "tool use"],
  },
  {
    key: "erp",
    title: "ERP & Odoo",
    blurb: "Odoo 19 migrations, BOM routing and desktop tools that clean and transform 98K-row datasets.",
    tags: ["Odoo 19", "Python", "pandas"],
  },
  {
    key: "security",
    title: "Security by Design",
    blurb: "Passkeys, 2FA, Argon2id, row-level security, strict CSP and audit trails as defaults.",
    tags: ["WebAuthn", "RLS", "OWASP"],
  },
  {
    key: "devops",
    title: "DevOps & Delivery",
    blurb: "Monorepos, automated tests and one-command deploys — 190+ production releases on Vercel.",
    tags: ["Docker", "Turborepo", "Vercel"],
  },
];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  year: string;
  summary: string;
  stack: string[];
  href?: string;
  repo?: string;
  hue: [string, string];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "gemeye",
    title: "GemEye",
    kicker: "AI · Computer Vision · Mobile",
    year: "2026",
    summary:
      "Grades blue sapphires on the 7-grade GEMCLOUD scale from a single photo, with confidence, uncertainty, Grad-CAM heatmaps and verifiable PDF certificates. BSc (Hons) final-year project.",
    stack: ["Flutter", "FastAPI", "TensorFlow", "EfficientNet", "MongoDB", "AWS S3", "Docker"],
    hue: ["#3b82f6", "#22d3ee"],
    featured: true,
  },
  {
    slug: "avatar-fit",
    title: "Virtual Avatar Fitting",
    kicker: "Startup · 3D · PWA",
    year: "2026",
    summary:
      "One avatar built from real body measurements gives a size verdict for any garment — in a shopper app, a retailer widget, or by scanning an in-store QR tag. English, Sinhala and Tamil.",
    stack: ["TypeScript", "React", "Three.js", "Fastify", "PostgreSQL", "Turborepo"],
    hue: ["#a78bfa", "#f472b6"],
    featured: true,
  },
  {
    slug: "orava-gems",
    title: "ORAVA Gems B2B",
    kicker: "Full Stack · Production",
    year: "2026",
    summary:
      "Catalogue, quotation cart, inquiries, meetings and an admin console for a Colombo gemstone exporter — 24 API routes, 14 Prisma models, 100+ deployments.",
    stack: ["Next.js", "TypeScript", "Prisma", "Tailwind", "Cloudinary", "Resend"],
    href: "https://orava-gem-store-web.vercel.app",
    hue: ["#22d3ee", "#34d399"],
    featured: true,
  },
  {
    slug: "cert-store",
    title: "ORAVA Certificate Store",
    kicker: "Security · Full Stack",
    year: "2026",
    summary:
      "A secure certificate vault with OCR key-point extraction, passkeys, 2FA, lockouts, a live system map and a security monitor — guarded by 2,280+ automated checks.",
    stack: ["Next.js 16", "Supabase", "PL/pgSQL", "Playwright", "Argon2id"],
    href: "https://orava-certificate-store.vercel.app",
    hue: ["#f59e0b", "#ef4444"],
    featured: true,
  },
  {
    slug: "odoo-dashboard",
    title: "Odoo 19 ERP Dashboard",
    kicker: "ERP · Data",
    year: "2026",
    summary:
      "Migration-readiness command centre for the move to Odoo 19: data-quality checks, seven animated workflows, a 14-module map and the full BoM structure.",
    stack: ["React", "Vite", "TypeScript", "Recharts", "Python"],
    repo: "https://github.com/Nirmana-KAS/Orava-Odoo-19-ERP-Dashboard",
    hue: ["#c084fc", "#6366f1"],
    featured: true,
  },
  {
    slug: "dambulla",
    title: "Dambulla Printers",
    kicker: "Creative Web · WebGL",
    year: "2026",
    summary:
      "An award-style 3D site for a print shop: a live CMYK halftone shader, foldable 3D products, upload-your-design previews and WhatsApp ordering.",
    stack: ["Vite", "Three.js", "GSAP", "Lenis"],
    href: "https://dambulla-printers.vercel.app",
    hue: ["#ec4899", "#facc15"],
    featured: true,
  },
  {
    slug: "erp-suite",
    title: "ORAVA ERP Decoder Suite",
    kicker: "ERP · Automation",
    year: "2026",
    summary: "10+ desktop tools turning raw SSKU codes into Odoo-ready products, attributes and sequenced BOMs.",
    stack: ["Python", "PyQt5", "openpyxl", "pandas"],
    hue: ["#10b981", "#22d3ee"],
  },
  {
    slug: "kumarasinghe",
    title: "Kumarasinghe Agri Services",
    kicker: "Creative Web · E-commerce",
    year: "2026",
    summary: "Cinematic 3D storefront: scroll-scrubbed footage, five crop worlds, 75 products, trilingual.",
    stack: ["Three.js", "GSAP", "ScrollTrigger"],
    hue: ["#84cc16", "#22c55e"],
  },
  {
    slug: "lexical",
    title: "Lexical Analyzer & Parser",
    kicker: "Compilers",
    year: "2025",
    summary: "Tokenizer, recursive-descent parser, symbol table and D3 parse trees with PDF export.",
    stack: ["Next.js", "Flask", "D3.js"],
    href: "https://lexical-analyzer-parser-pied.vercel.app",
    repo: "https://github.com/Nirmana-KAS/lexical-analyzer-parser",
    hue: ["#38bdf8", "#818cf8"],
  },
  {
    slug: "thambapanni",
    title: "Thambapanni RMS",
    kicker: "Desktop · Database",
    year: "2025",
    summary: "Restaurant POS, kitchen board, billing, inventory, reservations and role-based access.",
    stack: ["C#", ".NET", "SQL Server"],
    hue: ["#f97316", "#eab308"],
  },
  {
    slug: "eco-ev",
    title: "ECO EV",
    kicker: "Mobile",
    year: "2025",
    summary: "Find, book and pay for EV charging stations across Sri Lanka with live tracking.",
    stack: ["Flutter", "Firebase", "Google Maps"],
    repo: "https://github.com/Nirmana-KAS/eco-ev-app",
    hue: ["#22c55e", "#14b8a6"],
  },
  {
    slug: "ceylon-castle",
    title: "Ceylon Castle",
    kicker: "Full Stack · Payments",
    year: "2025",
    summary: "Hotel booking with CMS-driven rooms, reviews, Stripe checkout and webhooks.",
    stack: ["Next.js", "Sanity", "Stripe"],
    hue: ["#6366f1", "#ec4899"],
  },
];

export type StackItem = { name: string; icon: string; group: StackGroup };
export type StackGroup = "Languages" | "Frontend" | "Backend & Data" | "AI & ERP" | "DevOps & Security";

export const stackGroups: StackGroup[] = ["Languages", "Frontend", "Backend & Data", "AI & ERP", "DevOps & Security"];

export const stack: StackItem[] = [
  ...(
    [
      ["Python", "python"], ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Dart", "dart"],
      ["C#", "#C#"], ["Java", "openjdk"], ["PHP", "php"], ["SQL", "postgresql"], ["C++", "cplusplus"],
      ["C", "c"], ["HTML", "html5"], ["CSS", "css"], ["Bash", "gnubash"],
    ] as const
  ).map(([name, icon]) => ({ name, icon, group: "Languages" as const })),
  ...(
    [
      ["Next.js", "nextdotjs"], ["React", "react"], ["Three.js", "threedotjs"], ["GSAP", "gsap"],
      ["Tailwind", "tailwindcss"], ["Vite", "vite"], ["D3.js", "d3"], ["Flutter", "flutter"], ["Figma", "figma"],
    ] as const
  ).map(([name, icon]) => ({ name, icon, group: "Frontend" as const })),
  ...(
    [
      ["FastAPI", "fastapi"], ["ASP.NET", "dotnet"], ["Node.js", "nodedotjs"], ["Fastify", "fastify"], ["Flask", "flask"],
      ["Django", "django"], ["PostgreSQL", "postgresql"], ["Supabase", "supabase"], ["MongoDB", "mongodb"],
      ["SQL Server", "#SQL"], ["MySQL", "mysql"], ["Prisma", "prisma"], ["Firebase", "firebase"],
    ] as const
  ).map(([name, icon]) => ({ name, icon, group: "Backend & Data" as const })),
  ...(
    [
      ["TensorFlow", "tensorflow"], ["NumPy", "numpy"], ["pandas", "pandas"], ["LLM Agents", "claude"],
      ["Odoo 19", "odoo"], ["PyQt5", "qt"],
    ] as const
  ).map(([name, icon]) => ({ name, icon, group: "AI & ERP" as const })),
  ...(
    [
      ["Docker", "docker"], ["GitHub Actions", "githubactions"], ["Vercel", "vercel"], ["Turborepo", "turborepo"],
      ["pnpm", "pnpm"], ["Vitest", "vitest"], ["Linux", "linux"], ["Kali", "kalilinux"], ["Passkeys", "webauthn"],
      ["JWT", "jsonwebtokens"], ["OWASP", "owasp"], ["Git", "git"],
    ] as const
  ).map(([name, icon]) => ({ name, icon, group: "DevOps & Security" as const })),
];

export type Milestone = { period: string; title: string; org: string; place?: string; points: string[]; kind: "work" | "study" | "venture" };

export const journey: Milestone[] = [
  {
    period: "2026 — now",
    title: "Founder",
    org: "Virtual Try-On Platform",
    kind: "venture",
    points: [
      "Building measurement-based avatar fitting for online and in-store (QR) shoppers.",
      "Retailer plugins and a shared size engine in a TypeScript monorepo.",
    ],
  },
  {
    period: "Dec 2026",
    title: "BSc (Hons) Computer Science",
    org: "NSBM Green University",
    place: "Sri Lanka",
    kind: "study",
    points: ["Graduated with Second Class Upper Division honours.", "Final-year project: GemEye, AI colour grading for blue sapphires."],
  },
  {
    period: "Sep 2025 — Sep 2026",
    title: "IT & ERP (Odoo) Intern",
    org: "Orava (Pvt) Ltd",
    place: "Colombo",
    kind: "work",
    points: [
      "Led data preparation for the Odoo 19 migration and built the readiness dashboard.",
      "Shipped 10+ ERP decoder tools and two production web platforms.",
    ],
  },
  {
    period: "Internship",
    title: "Graphic Designer Intern",
    org: "Echem Educations (Pvt) Ltd",
    place: "Rajagiriya",
    kind: "work",
    points: ["Digital marketing and design department — campaigns, social and print design."],
  },
  {
    period: "2023 — now",
    title: "Freelance Developer",
    org: "Independent",
    kind: "work",
    points: ["Web, mobile and desktop products for Sri Lankan businesses — from print shops to hotels."],
  },
];

export const agentTrace: { t: string; tag: string; msg: string; tone: "text" | "violet" | "blue" | "cyan" | "green" | "amber" | "pink" }[] = [
  { t: "00.00", tag: "goal", msg: "decode SSKU F00EMFTB → build BOM", tone: "text" },
  { t: "00.11", tag: "planner", msg: "split into 4 subtasks", tone: "violet" },
  { t: "00.46", tag: "memory", msg: "recalled 3 similar runs", tone: "blue" },
  { t: "01.02", tag: "rag", msg: "retrieved 12 attribute rules", tone: "cyan" },
  { t: "01.84", tag: "tool", msg: "odoo.search_read(product.template)", tone: "green" },
  { t: "02.37", tag: "code", msg: "sequenced 7 BOM operations", tone: "amber" },
  { t: "03.02", tag: "critic", msg: "validation 0.97 → pass", tone: "pink" },
  { t: "03.18", tag: "output", msg: "BOM pushed to Odoo 19 ✓", tone: "green" },
];
