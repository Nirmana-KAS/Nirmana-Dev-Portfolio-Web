"use client";

import { motion } from "motion/react";
import { RevealText } from "./TextFx";

export function SectionHeading({ index, label, title, accent, className }: { index: string; label: string; title: string; accent?: string; className?: string }) {
  return (
    <div className={className}>
      <motion.div
        className="mb-6 flex items-center gap-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.8 }}
      >
        <span className="font-mono text-xs text-cyan">{index}</span>
        <motion.span
          className="h-px w-16 origin-left bg-gradient-to-r from-violet to-cyan"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <span className="eyebrow !text-muted">{label}</span>
      </motion.div>
      <h2 className="text-[clamp(2.4rem,6vw,5.2rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
        <RevealText text={title} />
        {accent && (
          <>
            {" "}
            <RevealText text={accent} className="font-serif font-normal italic tracking-[-0.02em]" wordClassName="text-gradient pr-[0.06em]" delay={0.15} />
          </>
        )}
      </h2>
    </div>
  );
}
