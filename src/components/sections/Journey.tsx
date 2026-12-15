"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { journey } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const kindColor = { work: "#22d3ee", study: "#a78bfa", venture: "#f472b6" } as const;
const kindLabel = { work: "Experience", study: "Education", venture: "Venture" } as const;

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="journey" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHeading index="06" label="Journey" title="Where I've" accent="been building." />

        <div ref={ref} className="relative mt-20">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-1/2" />
          <motion.div className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-violet via-cyan to-green md:left-1/2" style={{ scaleY }} />

          <ol className="space-y-16">
            {journey.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <li key={m.title + m.org} className="relative grid md:grid-cols-2 md:gap-16">
                  <motion.span
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 bg-ink md:left-1/2 md:-translate-x-1/2"
                    style={{ borderColor: kindColor[m.kind] }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-30% 0px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <span className="absolute inset-0 animate-ping rounded-full opacity-40" style={{ background: kindColor[m.kind] }} />
                  </motion.span>

                  <motion.div
                    className={`pl-10 md:pl-0 ${left ? "md:pr-4 md:text-right" : "md:col-start-2 md:pl-4"}`}
                    initial={{ opacity: 0, x: left ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-20% 0px" }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] ${left ? "md:justify-end" : ""}`}>
                      <span style={{ color: kindColor[m.kind] }}>{kindLabel[m.kind]}</span>
                      <span className="text-dim">/</span>
                      <span className="text-muted">{m.period}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{m.title}</h3>
                    <p className="mt-1 text-muted">
                      {m.org}
                      {m.place ? <span className="text-dim"> · {m.place}</span> : null}
                    </p>
                    <ul className={`mt-4 space-y-2 text-sm leading-relaxed text-muted ${left ? "md:ml-auto" : ""} max-w-md`}>
                      {m.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
