"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { roles, site } from "@/data/site";
import { useClock, useIntroDone } from "@/hooks/useIntro";
import { Magnetic } from "@/components/ui/Magnetic";
import { ScrambleText } from "@/components/ui/TextFx";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { HeroPortrait } from "./HeroPortrait";

const NeuralCore = dynamic(() => import("@/components/three/NeuralCore"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 animate-pulse-soft bg-[radial-gradient(circle_at_center,rgba(167,139,250,.18),transparent_55%)]" />,
});

const EASE = [0.16, 1, 0.3, 1] as const;

function Line({ children, delay, play, className }: { children: React.ReactNode; delay: number; play: boolean; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${className ?? ""}`}
        initial={{ y: "108%", rotate: 3 }}
        animate={play ? { y: "0%", rotate: 0 } : undefined}
        transition={{ duration: 1.2, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const play = useIntroDone();
  const clock = useClock(site.timeZone);
  const { scrollTo } = useSmoothScroll();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(id);
  }, [play]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: play ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28">
      {/* backdrop */}
      <div className="grid-bg pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_65%)]" />
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-20 h-[38rem] w-[38rem] rounded-full bg-violet/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 -top-20 -z-20 h-[30rem] w-[30rem] rounded-full bg-cyan/10 blur-[120px]" />

      <div className="absolute bottom-[-12%] right-[-30%] top-[34%] -z-10 w-[130%] opacity-45 md:bottom-[22%] md:right-[-10%] md:top-[-14%] md:w-[64%] md:opacity-100">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={play ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 2.2, ease: EASE, delay: 0.2 }}
        >
          <NeuralCore />
        </motion.div>
      </div>
      <HeroPortrait />

      <div className="container-x flex flex-1 flex-col justify-center">
        <motion.div {...fade(0.1)} className="mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-line bg-panel/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
          </span>
          Available for work
          <span className="text-dim">/</span>
          <span className="tabular-nums text-fg">{clock || "--:--:--"}</span>
          <span className="hidden sm:inline">Colombo</span>
        </motion.div>

        <h1 className="text-[clamp(3.6rem,13vw,11.5rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
          <Line delay={0.15} play={play}>Shehan</Line>
          <Line delay={0.27} play={play} className="pl-[0.04em] font-serif font-normal italic tracking-[-0.02em] text-gradient">
            Nirmana<span className="not-italic text-fg">.</span>
          </Line>
        </h1>

        <motion.p {...fade(0.55)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          Software engineer building
          <span className="my-1.5 block font-mono text-[0.95em] text-fg">
            <span className="text-cyan">&lt;</span>
            <ScrambleText key={roleIdx} text={roles[roleIdx]} />
            <span className="text-cyan"> /&gt;</span>
          </span>
          with clean architecture, real security and motion that feels alive.
        </motion.p>

        <motion.div {...fade(0.7)} className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <button
              onClick={() => scrollTo("#work", { offset: -40 })}
              className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-fg py-3.5 pl-6 pr-3.5 text-sm font-medium text-ink"
            >
              <span className="relative z-10">Explore my work</span>
              <span className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-ink text-fg transition-transform duration-500 group-hover:rotate-[-45deg]">→</span>
              <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-violet to-cyan transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => scrollTo("#contact", { offset: -40 })}
              className="rounded-full border border-line-2 px-6 py-3.5 text-sm font-medium text-fg backdrop-blur transition-colors hover:border-violet hover:text-violet"
            >
              Get in touch
            </button>
          </Magnetic>
          <span className="hidden font-mono text-xs text-dim md:inline">
            or press <kbd className="rounded border border-line-2 px-1.5 py-0.5 text-muted">Ctrl</kbd> + <kbd className="rounded border border-line-2 px-1.5 py-0.5 text-muted">K</kbd>
          </span>
        </motion.div>
      </div>

      <motion.div {...fade(0.9)} className="container-x pb-8 pt-16">
        <div className="hairline mb-6" />
        <div className="grid grid-cols-2 gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:grid-cols-5">
          {[
            ["Degree", "BSc (Hons) CS"],
            ["Honours", "Second Upper"],
            ["University", "NSBM Green"],
            ["Focus", "AI · Full Stack · ERP"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-dim">{k}</p>
              <p className="mt-1 text-fg">{v}</p>
            </div>
          ))}
          <button onClick={() => scrollTo("#about", { offset: -40 })} className="col-span-2 flex items-center gap-3 justify-self-start md:col-span-1 md:justify-self-end" aria-label="Scroll to about">
            <span className="relative h-9 w-5 rounded-full border border-line-2">
              <motion.span className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-cyan" animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
            </span>
            Scroll
          </button>
        </div>
      </motion.div>
    </section>
  );
}
