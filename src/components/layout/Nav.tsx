"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { nav, site } from "@/data/site";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { useIntroDone } from "@/hooks/useIntro";

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { scrollTo } = useSmoothScroll();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const intro = useIntroDone();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 600 && !open);
    setScrolled(y > 24);
  });

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`, { offset: -40 });
  };

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-violet via-blue to-cyan" style={{ scaleX: progress }} />
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={intro ? { y: hidden ? -100 : 0, opacity: 1 } : undefined}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-4 z-50 px-4"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-3 py-2 transition-colors duration-500 ${
            scrolled ? "border-line bg-ink/70 backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
          aria-label="Primary"
        >
          <button onClick={() => scrollTo(0)} className="group flex items-center gap-3 rounded-xl px-2 py-1.5" aria-label="Back to top">
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-violet to-cyan font-mono text-sm font-bold text-ink">
              SN
              <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-700 group-hover:translate-x-full" />
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              {site.name}
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{site.role}</span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 rounded-xl border border-line/70 bg-panel/50 p-1 lg:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => go(n.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-sm transition-colors ${active === n.id ? "text-fg" : "text-muted hover:text-fg"}`}
                >
                  {active === n.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-line-2/70" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{n.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-xl border border-line px-3 py-2 font-mono text-xs text-muted transition-colors hover:border-line-2 hover:text-fg md:flex"
              aria-label="Open command palette"
            >
              <span>Search</span>
              <kbd className="rounded-md border border-line-2 px-1.5 py-0.5 text-[10px]">Ctrl K</kbd>
            </button>
            <button
              onClick={() => go("contact")}
              className="hidden rounded-xl bg-fg px-4 py-2 text-sm font-medium text-ink transition-transform hover:scale-[1.03] sm:block"
            >
              Let&apos;s talk
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line lg:hidden"
              aria-expanded={open}
              aria-label="Menu"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-fg transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-5 bg-fg transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink/95 px-6 pb-12 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <button onClick={() => go(n.id)} className="flex w-full items-baseline gap-4 py-2 text-left text-5xl font-semibold tracking-tight">
                    <span className="font-mono text-xs text-cyan">0{i + 1}</span>
                    {n.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 font-mono text-xs text-muted">{site.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
