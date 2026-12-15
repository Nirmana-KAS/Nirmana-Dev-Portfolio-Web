"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects, type Project } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectArt } from "./ProjectArt";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);
/** art style per featured card: orbit, bars, grid, shield, waves, hex */
const artFor = [4, 1, 3, 0, 2, 5];

function Links({ p }: { p: Project }) {
  if (!p.href && !p.repo) return <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">Private repository</span>;
  return (
    <div className="flex gap-2">
      {p.href && (
        <a href={p.href} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="rounded-full bg-fg px-4 py-2 text-xs font-medium text-ink transition-transform hover:scale-105">
          Live site ↗
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener noreferrer" data-cursor="Code" className="rounded-full border border-line-2 px-4 py-2 text-xs font-medium transition-colors hover:border-fg">
          Source ↗
        </a>
      )}
    </div>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  return (
    <article className="work-card group relative flex w-[min(86vw,560px)] shrink-0 flex-col" data-cursor={p.href ? "Open" : undefined}>
      <div className="card overflow-hidden">
        <ProjectArt project={p} variant={artFor[i] ?? i} className="aspect-[4/3] transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]" />
        <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="rounded-full bg-ink/70 px-2.5 py-1 text-fg backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
          <span className="rounded-full bg-ink/70 px-2.5 py-1 text-muted backdrop-blur">{p.year}</span>
        </div>
        <h3 className="pointer-events-none absolute bottom-5 left-6 right-6 text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-none tracking-[-0.04em]">{p.title}</h3>
      </div>
      <div className="mt-5 flex flex-1 flex-col px-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">{p.kicker}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-md border border-line bg-panel/60 px-2 py-0.5 font-mono text-[10px] text-muted">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-5">
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

function MoreList() {
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 26 });
  const sy = useSpring(y, { stiffness: 260, damping: 26 });

  return (
    <div
      className="relative mt-28"
      onPointerMove={(e) => {
        x.set(e.clientX + 24);
        y.set(e.clientY - 110);
      }}
      onPointerLeave={() => setHover(null)}
    >
      <p className="eyebrow mb-6 !text-muted">More projects</p>
      <ul className="border-t border-line">
        {more.map((p, i) => {
          const href = p.href ?? p.repo;
          const Row = (
            <motion.div
              className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-6 md:grid-cols-[3rem_1.4fr_1fr_1fr_4rem]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              onPointerEnter={() => setHover(i)}
            >
              <span className="hidden font-mono text-xs text-dim md:block">{String(featured.length + i + 1).padStart(2, "0")}</span>
              <span className="text-2xl font-semibold tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-3 sm:text-3xl">{p.title}</span>
              <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-muted md:block">{p.kicker}</span>
              <span className="hidden font-mono text-xs text-dim md:block">{p.stack.join(" · ")}</span>
              <span className="text-right font-mono text-xs text-muted">{href ? "↗" : p.year}</span>
            </motion.div>
          );
          return (
            <li key={p.slug}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                  {Row}
                </a>
              ) : (
                Row
              )}
            </li>
          );
        })}
      </ul>

      <motion.div className="pointer-events-none fixed left-0 top-0 z-30 hidden w-72 md:block" style={{ x: sx, y: sy }}>
        <AnimatePresence>
          {hover !== null && (
            <motion.div
              key="preview"
              className="overflow-hidden rounded-xl border border-line-2 shadow-2xl"
              initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectArt project={more[hover]} variant={[3, 2, 5, 1, 4, 0][hover % 6]} className="aspect-[4/3]" />
              <p className="absolute bottom-3 left-4 text-sm font-medium">{more[hover].summary.slice(0, 60)}…</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export function Work() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => bar.current && (bar.current.style.transform = `scaleX(${self.progress})`),
          },
        });
        gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
          gsap.fromTo(
            card,
            { rotate: 2.5, y: 40, opacity: 0.4 },
            { rotate: 0, y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 55%", scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: pin },
  );

  return (
    <section id="work" className="relative pt-28 sm:pt-40">
      <div className="container-x">
        <SectionHeading index="03" label="Selected work" title="Things I've" accent="shipped." />
      </div>

      <div ref={pin} className="relative mt-14 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div ref={track} className="flex flex-col gap-16 px-[clamp(1.25rem,4vw,3rem)] lg:flex-row lg:gap-10 lg:pr-[20vw] lg:will-change-transform">
          <div className="hidden w-[300px] shrink-0 flex-col justify-end pb-24 lg:flex">
            <p className="text-lg leading-relaxed text-muted">
              Production platforms, AI research and creative WebGL — <span className="text-fg">built end to end</span>, from schema to shader.
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-dim">Scroll →</p>
          </div>
          {featured.map((p, i) => (
            <Card key={p.slug} p={p} i={i} />
          ))}
        </div>
        <div className="container-x mt-10 hidden lg:block">
          <div className="h-px w-full bg-line">
            <div ref={bar} className="h-px origin-left scale-x-0 bg-gradient-to-r from-violet to-cyan" />
          </div>
        </div>
      </div>

      <div className="container-x pb-10">
        <MoreList />
      </div>
    </section>
  );
}
