import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site } from "@/data/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { Preloader } from "@/components/ui/Preloader";
import { Chrome } from "@/components/layout/Chrome";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Software Engineer · Full Stack, AI & ERP`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Shehan Nirmana", "software engineer", "full stack developer", "agentic AI", "machine learning",
    "Odoo ERP", "Next.js", "Sri Lanka", "portfolio", "NSBM",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    url: site.url,
    title: `${site.name} — Software Engineer`,
    description: site.description,
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Software Engineer`,
    description: site.description,
    creator: "@nirmana_shehan",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}/images/shehan-nirmana.jpg`,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressCountry: "LK", addressLocality: "Colombo" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "NSBM Green University" },
  sameAs: site.socials.filter((s) => s.icon !== "mail").map((s) => s.href),
  knowsAbout: ["Full Stack Development", "Machine Learning", "Agentic AI", "Odoo ERP", "Cyber Security"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <SmoothScroll>
          <Preloader />
          <Chrome />
          {children}
          <Cursor />
        </SmoothScroll>
        <div className="noise" aria-hidden />
      </body>
    </html>
  );
}
