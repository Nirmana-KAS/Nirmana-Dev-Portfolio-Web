"use client";

import { motion } from "motion/react";
import { expertise } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExpertiseVisual } from "./ExpertiseVisuals";

const spans: Record<string, string> = {
  fullstack: "lg:col-span-2",
  ai: "",
  agents: "",
  erp: "",
  security: "",
  devops: "lg:col-span-3",
};

export function Expertise() {
  return (
    <section id="expertise" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHeading index="02" label="Expertise" title="Six disciplines," accent="one system." />
        <p className="mt-6 max-w-xl text-muted">
          I work across the stack and the lifecycle — so the model, the API, the ERP and the pipeline that ships them were designed to fit together.
        </p>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((e, i) => (
            <motion.article
              key={e.key}
              className={`card spotlight group flex flex-col overflow-hidden ${spans[e.key]} ${e.key === "devops" ? "md:col-span-2" : ""}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
              onPointerMove={(ev) => {
                const r = ev.currentTarget.getBoundingClientRect();
                ev.currentTarget.style.setProperty("--mx", `${ev.clientX - r.left}px`);
                ev.currentTarget.style.setProperty("--my", `${ev.clientY - r.top}px`);
              }}
            >
              <div className={`relative ${e.key === "devops" ? "h-36" : "h-56"} border-b border-line/70 bg-[radial-gradient(circle_at_50%_0%,rgba(167,139,250,.08),transparent_70%)]`}>
                <ExpertiseVisual k={e.key} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight">{e.title}</h3>
                  <span className="font-mono text-xs text-dim">0{i + 1}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{e.blurb}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {e.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted transition-colors group-hover:border-line-2 group-hover:text-fg">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
