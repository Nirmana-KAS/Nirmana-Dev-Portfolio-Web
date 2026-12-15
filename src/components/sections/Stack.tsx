"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { stack, stackGroups, type StackGroup } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcon";

type Filter = "All" | StackGroup;

function IconMarquee({ reverse }: { reverse?: boolean }) {
  const items = reverse ? [...stack].reverse() : stack;
  return (
    <div className="relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-3" style={{ animationDirection: reverse ? "reverse" : "normal", ["--marquee-duration" as string]: "70s" }}>
        {[...items, ...items].map((s, i) => (
          <span key={i} className="flex items-center gap-2.5 rounded-full border border-line bg-panel/50 py-2 pl-2.5 pr-4 text-sm text-muted">
            <TechIcon slug={s.icon} size={18} />
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...stackGroups];
  const items = filter === "All" ? stack : stack.filter((s) => s.group === filter);

  return (
    <section id="stack" className="relative py-28 sm:py-40">
      <div className="container-x">
        <SectionHeading index="05" label="Stack" title="Tools I reach for," accent="every day." />
      </div>

      <div className="mt-14 space-y-1">
        <IconMarquee />
        <IconMarquee reverse />
      </div>

      <div className="container-x mt-16">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter technologies">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${filter === f ? "text-ink" : "text-muted hover:text-fg"}`}
            >
              {filter === f && <motion.span layoutId="stack-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{f}</span>
              <span className={`relative ml-1.5 font-mono text-[10px] ${filter === f ? "text-ink/60" : "text-dim"}`}>
                {f === "All" ? stack.length : stack.filter((s) => s.group === f).length}
              </span>
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          <AnimatePresence mode="popLayout">
            {items.map((s, i) => (
              <motion.li
                layout
                key={`${s.group}-${s.name}`}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: "spring", stiffness: 300, damping: 26, delay: Math.min(i * 0.012, 0.3) }}
                className="card spotlight group flex aspect-square flex-col items-center justify-center gap-3"
                onPointerMove={(ev) => {
                  const r = ev.currentTarget.getBoundingClientRect();
                  ev.currentTarget.style.setProperty("--mx", `${ev.clientX - r.left}px`);
                  ev.currentTarget.style.setProperty("--my", `${ev.clientY - r.top}px`);
                }}
              >
                <TechIcon slug={s.icon} size={34} className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:scale-110" />
                <span className="px-1 text-center font-mono text-[10px] text-muted group-hover:text-fg">{s.name}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
