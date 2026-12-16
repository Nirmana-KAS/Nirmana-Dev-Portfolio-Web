"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/data/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { RevealText } from "@/components/ui/TextFx";
import { TechIcon } from "@/components/ui/TechIcon";
import { linkedinPath } from "@/lib/icons";
import { useClock } from "@/hooks/useIntro";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { ContactFigure } from "./ContactFigure";

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "linkedin")
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
        <path d={linkedinPath} />
      </svg>
    );
  if (icon === "mail")
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  return <TechIcon slug={icon} size={18} className="[&_path]:fill-current" />;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const clock = useClock(site.timeZone);
  const { scrollTo } = useSmoothScroll();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-28 sm:pt-40">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_50%_100%,black,transparent_70%)]" />
      <div className="pointer-events-none absolute bottom-[-20rem] left-1/2 -z-10 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet/15 blur-[160px]" />

      <div className="container-x relative">
        <ContactFigure />
        <p className="eyebrow mb-8">07 — Contact</p>
        <h2 className="relative z-10 text-[clamp(3rem,10vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] lg:text-[7.2vw]">
          <RevealText text="Let's build" />
          <br />
          <RevealText text="something" className="font-serif font-normal italic tracking-[-0.02em]" wordClassName="text-gradient pr-[0.06em]" delay={0.1} />{" "}
          <RevealText text="real." delay={0.2} />
        </h2>

        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between lg:pr-[30%]">
          <p className="max-w-md text-lg text-muted">
            Have a product, an AI idea, an ERP headache or a security review in mind? I reply within a day.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.25}>
              <button
                onClick={copy}
                data-cursor="Copy"
                className="group relative flex items-center gap-4 overflow-hidden rounded-full border border-line-2 bg-panel py-3 pl-6 pr-3 text-left"
              >
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Email me</span>
                  <span className="block text-sm sm:text-base">{site.email}</span>
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-fg text-ink">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? "ok" : "copy"} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.2 }}>
                      {copied ? "✓" : "⧉"}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${site.email}`} className="block rounded-full bg-gradient-to-r from-violet to-cyan px-7 py-4 text-sm font-semibold text-ink transition-transform hover:scale-105">
                Start a project →
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap gap-3 pb-6 lg:pr-[30%]">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.icon === "mail" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full border border-line px-4 py-2.5 text-sm text-muted transition-colors hover:border-fg hover:text-fg"
            >
              <SocialIcon icon={s.icon} />
              {s.label}
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          ))}
        </div>
      </div>

      <footer className="container-x mt-28 border-t border-line py-8">
        <div className="flex flex-col gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-dim md:flex-row md:items-center md:justify-between">
          <span>© 2026 {site.name}</span>
          <span>
            {site.location} · <span className="tabular-nums text-muted">{clock}</span>
          </span>
          <span>Built with Next.js 16 · R3F · GSAP · Motion</span>
          <button onClick={() => scrollTo(0)} className="text-left text-muted transition-colors hover:text-fg md:text-right">
            Back to top ↑
          </button>
        </div>
        <p className="pointer-events-none mt-10 select-none text-center text-[18.5vw] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--color-line-2)]">
          NIRMANA
        </p>
      </footer>
    </section>
  );
}
