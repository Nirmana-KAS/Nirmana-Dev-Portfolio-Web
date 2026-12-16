"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import halfBody from "@/assets/photos/half-body.png";
import { CutoutPhoto } from "@/components/ui/CutoutPhoto";
import { useIntroDone } from "@/hooks/useIntro";

/** Half-body portrait standing in front of the neural core, with depth parallax. */
export function HeroPortrait() {
  const play = useIntroDone();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 900], [0, -140]);
  const fade = useTransform(scrollY, [200, 800], [1, 0]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * -18);
      my.set((e.clientY / window.innerHeight - 0.5) * -10);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <motion.div className="pointer-events-none absolute bottom-0 right-[4%] -z-[5] hidden h-[86svh] max-h-[960px] md:block xl:right-[7%]" style={{ y: lift, opacity: fade }}>
      <motion.div
        className="h-full"
        style={{ x: sx, y: sy }}
        initial={{ clipPath: "inset(100% 0 0 0)", y: 60 }}
        animate={play ? { clipPath: "inset(0% 0 0 0)", y: 0 } : undefined}
        transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
      >
        <CutoutPhoto src={halfBody} alt="Shehan Nirmana" priority sizes="(min-width: 768px) 40vw, 0px" className="h-full" />
      </motion.div>

      {/* HUD tag pinned beside the shoulder */}
      <motion.div
        className="absolute left-[-10rem] top-[64%] hidden items-center gap-3 xl:flex"
        initial={{ opacity: 0, x: -20 }}
        animate={play ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 1, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="rounded-lg border border-line-2 bg-ink/70 px-3 py-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted backdrop-blur">
          <span className="text-cyan">BSc (Hons) CS</span>
          <br />
          NSBM · 2nd Upper
        </div>
        <span className="h-px w-16 bg-gradient-to-r from-line-2 to-cyan" />
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan" />
        </span>
      </motion.div>
    </motion.div>
  );
}
