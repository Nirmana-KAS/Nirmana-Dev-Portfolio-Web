"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { agentTrace } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tone: Record<string, string> = {
  text: "text-fg", violet: "text-violet", blue: "text-blue", cyan: "text-cyan", green: "text-green", amber: "text-amber", pink: "text-pink",
};

const principles = [
  { k: "Plan", d: "Decompose goals into verifiable steps before touching a tool." },
  { k: "Ground", d: "Retrieve real business data — ERP, docs, history — never guess." },
  { k: "Act", d: "Call typed tools with guardrails, least privilege and audit logs." },
  { k: "Verify", d: "A critic scores every result; nothing ships below threshold." },
];

function AgentTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const [n, setN] = useState(0);
  const [run, setRun] = useState(1);

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(
      () => {
        if (n < agentTrace.length + 1) setN(n + 1);
        else {
          setN(0);
          setRun((r) => r + 1);
        }
      },
      n === agentTrace.length + 1 ? 3200 : n === 0 ? 700 : 620,
    );
    return () => clearTimeout(id);
  }, [n, inView]);

  const progress = Math.min(1, n / agentTrace.length);

  return (
    <div ref={ref} className="card overflow-hidden font-mono text-[12.5px]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-dim">agent.trace</span>
        </div>
        <span className="flex items-center gap-2 text-[11px] text-dim">
          <span className={`h-1.5 w-1.5 rounded-full ${n <= agentTrace.length ? "animate-pulse-soft bg-red-400" : "bg-green"}`} />
          run #{String(run).padStart(4, "0")}
        </span>
      </div>
      <div className="relative h-1 bg-line">
        <motion.div className="h-full bg-gradient-to-r from-violet to-cyan" animate={{ width: `${progress * 100}%` }} transition={{ duration: 0.5 }} />
      </div>
      <div className="min-h-[330px] space-y-2.5 p-5">
        <AnimatePresence mode="popLayout">
          {agentTrace.slice(0, n).map((l) => (
            <motion.div
              key={`${run}-${l.t}`}
              className="grid grid-cols-[3.2rem_4.4rem_1fr] gap-2"
              initial={{ opacity: 0, x: -10, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="text-dim">{l.t}</span>
              <span className={`font-semibold ${tone[l.tone]}`}>{l.tag}</span>
              <span className="text-fg/90">{l.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {n > agentTrace.length && (
          <motion.p className="border-t border-line pt-3 text-green" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            ✓ completed in 3.2s · 6 tool calls · 0 errors
          </motion.p>
        )}
        {n <= agentTrace.length && <span className="inline-block h-4 w-2 animate-blink bg-fg align-middle" />}
      </div>
    </div>
  );
}

export function Lab() {
  return (
    <section id="lab" className="relative overflow-hidden py-28 sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/[0.07] blur-[140px]" />
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <SectionHeading index="04" label="Lab · Agentic AI" title="Agents that" accent="check their work." />
          <p className="mt-6 max-w-lg text-muted">
            My agent runtimes don&apos;t just chat — they plan, retrieve, act on real systems like Odoo, and verify the result before anything is committed.
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {principles.map((p, i) => (
              <motion.div
                key={p.k}
                className="bg-ink-2 p-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <p className="font-mono text-xs text-cyan">0{i + 1} / {p.k}</p>
                <p className="mt-2 text-sm text-muted">{p.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} style={{ transformPerspective: 1200 }}>
          <AgentTerminal />
        </motion.div>
      </div>
    </section>
  );
}
