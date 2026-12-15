"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAME = "SHEHAN NIRMANA";

/** Intro curtain: counter 000→100 with name reveal. Shown once per browser session. */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("sn-intro") === "1";
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      // repeat visit: lift the curtain on the next frame without the counter
      const id = requestAnimationFrame(() => {
        setShow(false);
        window.dispatchEvent(new Event("intro:done"));
      });
      return () => cancelAnimationFrame(id);
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const dur = 1900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
          try {
            sessionStorage.setItem("sn-intro", "1");
          } catch {}
          window.dispatchEvent(new Event("intro:done"));
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-6 sm:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-muted">
            <span>Portfolio — 2026</span>
            <span className="hidden sm:inline">Colombo, Sri Lanka</span>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              className="flex flex-wrap text-[13vw] font-semibold leading-[0.9] tracking-[-0.04em] sm:text-[9vw]"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } } }}
            >
              {NAME.split("").map((c, i) => (
                <motion.span
                  key={i}
                  className={c === " " ? "w-[0.3em]" : "inline-block"}
                  variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } } }}
                >
                  {c === " " ? "" : c}
                </motion.span>
              ))}
            </motion.h2>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-px flex-1 overflow-hidden bg-line">
              <div className="h-full bg-gradient-to-r from-violet to-cyan" style={{ width: `${count}%` }} />
            </div>
            <span className="font-mono text-5xl tabular-nums text-fg sm:text-7xl">{String(count).padStart(3, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
