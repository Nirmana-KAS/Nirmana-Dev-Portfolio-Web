"use client";

import { motion } from "motion/react";
import { about } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp, ScrollWords } from "@/components/ui/TextFx";
import { PortraitCard } from "./PortraitCard";

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHeading index="01" label="About" title="Engineer by craft," accent="designer by instinct." />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <ScrollWords
              text={about.statement}
              highlight={["real-world", "secure", "beautifully", "remember"]}
              className="text-[clamp(1.5rem,2.6vw,2.35rem)] font-medium leading-[1.3] tracking-[-0.02em]"
            />
            <motion.div
              className="card mt-12 overflow-hidden font-mono text-sm"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-dim">~/shehan — zsh</span>
              </div>
              <div className="space-y-2 p-5">
                <p>
                  <span className="text-green">❯</span> <span className="text-cyan">whoami</span> --verbose
                </p>
                {about.whoami.map(([k, v], i) => (
                  <motion.p
                    key={k}
                    className="flex gap-3"
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12, duration: 0.4 }}
                  >
                    <span className="text-green">✓</span>
                    <span className="w-16 shrink-0 text-violet">{k}</span>
                    <span className="text-fg">{v}</span>
                  </motion.p>
                ))}
                <p className="pt-1">
                  <span className="text-green">❯</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-fg" />
                </p>
              </div>
            </motion.div>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <PortraitCard />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {about.stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="group relative bg-ink-2 p-6 sm:p-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              <CountUp to={s.value} suffix={s.suffix} className="block text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl" />
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">{s.label}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-violet to-cyan transition-all duration-700 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
