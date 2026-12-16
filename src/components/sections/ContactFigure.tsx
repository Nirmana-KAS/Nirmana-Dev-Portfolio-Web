"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import fullBody from "@/assets/photos/full-body.png";
import { CutoutPhoto } from "@/components/ui/CutoutPhoto";
import { site } from "@/data/site";
import { useClock } from "@/hooks/useIntro";

/** Full-body figure beside the contact headline, drifting with scroll. */
export function ContactFigure() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [120, -80]);
  const glow = useTransform(scrollYProgress, [0.2, 0.55], [0, 1]);
  const clock = useClock(site.timeZone);

  return (
    <div ref={ref} className="pointer-events-none absolute bottom-0 right-[3%] top-0 hidden w-[26%] max-w-[360px] lg:block xl:right-[6%]" aria-hidden>
      <motion.div className="absolute inset-x-0 bottom-0 flex h-full items-end justify-center" style={{ y }}>
        <motion.div
          className="relative h-[92%]"
          initial={{ opacity: 0, x: 60, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <CutoutPhoto src={fullBody} alt="" sizes="(min-width: 1024px) 26vw, 0px" className="h-full" />

          {/* status tag */}
          <div className="absolute right-[78%] top-[18%] flex items-center gap-3">
            <div className="whitespace-nowrap rounded-lg border border-line-2 bg-ink/75 px-3 py-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted backdrop-blur">
              <span className="flex items-center gap-2 text-green">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-green" /> online
              </span>
              colombo · <span className="tabular-nums text-fg">{clock}</span>
            </div>
            <span className="h-px w-10 bg-gradient-to-r from-line-2 to-green" />
          </div>
        </motion.div>
      </motion.div>
      {/* floor glow */}
      <motion.div className="absolute bottom-2 left-1/2 h-8 w-[55%] -translate-x-1/2 rounded-[100%] bg-violet/40 blur-xl" style={{ opacity: glow }} />
    </div>
  );
}
