"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import face from "@/assets/photos/face.png";

const ParticlePortrait = dynamic(() => import("@/components/three/ParticlePortrait"), { ssr: false });

type Mode = "particles" | "photo";

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-5 w-5 border-cyan ${className}`} />;
}

/** Holographic portrait card: WebGL particle face ↔ real photo with scan reveal. */
export function PortraitCard() {
  const [mode, setMode] = useState<Mode>("particles");
  const [points, setPoints] = useState(0);
  const onReady = useCallback((n: number) => setPoints(n), []);

  return (
    <motion.figure
      className="card group relative aspect-[4/5] w-full overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      data-cursor={mode === "particles" ? "Touch" : undefined}
    >
      {/* backdrop */}
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_50%_45%,black,transparent_75%)]" />
      <div className="absolute left-1/2 top-[42%] h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[80px]" />

      {/* particles */}
      <div className={`absolute inset-x-0 bottom-0 top-10 transition-opacity duration-700 ${mode === "particles" ? "opacity-100" : "opacity-0"}`}>
        <ParticlePortrait src="/images/face-sample.png" assembled={mode === "particles"} onReady={onReady} />
      </div>

      {/* real photo with scan reveal */}
      <AnimatePresence>
        {mode === "photo" && (
          <motion.div
            key="photo"
            className="absolute inset-x-0 bottom-0 top-10"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image src={face} alt="Portrait of Shehan Nirmana" fill sizes="(min-width: 1024px) 36vw, 90vw" placeholder="blur" className="object-contain object-bottom" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,#05060a)]" />
            <motion.div
              className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-cyan/25 to-transparent"
              initial={{ top: "-20%" }}
              animate={{ top: "110%" }}
              transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* continuous scanline */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent"
          animate={{ top: ["8%", "96%", "8%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* HUD */}
      <Corner className="left-4 top-4 border-l border-t" />
      <Corner className="right-4 top-4 border-r border-t" />
      <Corner className="bottom-4 left-4 border-b border-l" />
      <Corner className="bottom-4 right-4 border-b border-r" />

      <div className="absolute inset-x-6 top-6 flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
        <div className="text-muted">
          <p className="text-cyan">portrait.sys</p>
          <p className="mt-1">subject // s. nirmana</p>
        </div>
        <div className="flex rounded-full border border-line-2 bg-ink/70 p-0.5 backdrop-blur" role="tablist" aria-label="Portrait mode">
          {(["particles", "photo"] as Mode[]).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className={`relative rounded-full px-2.5 py-1 transition-colors ${mode === m ? "text-ink" : "text-muted hover:text-fg"}`}
            >
              {mode === m && <motion.span layoutId="portrait-pill" className="absolute inset-0 rounded-full bg-cyan" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
              <span className="relative">{m}</span>
            </button>
          ))}
        </div>
      </div>

      <figcaption className="absolute inset-x-6 bottom-6 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        <span>
          <span className="text-fg">{points ? points.toLocaleString() : "—"}</span> points · webgl
        </span>
        <span className="hidden sm:inline">{mode === "particles" ? "hover to disturb" : "source: photo"}</span>
      </figcaption>
    </motion.figure>
  );
}
