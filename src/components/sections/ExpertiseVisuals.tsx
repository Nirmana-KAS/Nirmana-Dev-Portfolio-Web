"use client";

import { motion } from "motion/react";
import type { Expertise } from "@/data/site";

const loop = { repeat: Infinity, ease: "easeInOut" as const };

function FullStack() {
  const layers = [
    { label: "UI · Next.js / Flutter", c: "#22d3ee" },
    { label: "API · FastAPI / ASP.NET", c: "#a78bfa" },
    { label: "DATA · Postgres / Mongo", c: "#34d399" },
  ];
  return (
    <div className="relative h-full w-full [perspective:900px]">
      <div className="absolute inset-0 grid place-items-center [transform:rotateX(55deg)_rotateZ(-35deg)] [transform-style:preserve-3d]">
        {layers.map((l, i) => (
          <motion.div
            key={l.label}
            className="absolute flex h-28 w-56 items-end rounded-xl border bg-ink/70 p-3 font-mono text-[10px] backdrop-blur"
            style={{ borderColor: l.c, boxShadow: `0 0 40px -12px ${l.c}`, color: l.c }}
            animate={{ z: [i * 38 - 38, i * 38 - 18, i * 38 - 38] }}
            transition={{ ...loop, duration: 3.2, delay: i * 0.25 }}
          >
            {l.label}
            <span className="absolute right-3 top-3 flex gap-1">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-1 w-6 rounded-full" style={{ background: l.c, opacity: 0.25 + d * 0.2 }} />
              ))}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Neural() {
  const cols = [3, 4, 4, 2];
  const nodes = cols.flatMap((n, ci) => Array.from({ length: n }, (_, ri) => ({ x: 30 + ci * 80, y: 100 - ((n - 1) * 34) / 2 + ri * 34, ci })));
  const edges: [typeof nodes[0], typeof nodes[0]][] = [];
  nodes.forEach((a) => nodes.forEach((b) => b.ci === a.ci + 1 && edges.push([a, b])));
  return (
    <svg viewBox="0 0 300 200" className="h-full w-full">
      {edges.map(([a, b], i) => (
        <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#2a3146" strokeWidth="1" />
      ))}
      {edges.filter((_, i) => i % 3 === 0).map(([a, b], i) => (
        <motion.circle
          key={`p${i}`}
          r="2.2"
          fill={i % 2 ? "#22d3ee" : "#a78bfa"}
          initial={{ cx: a.x, cy: a.y, opacity: 0 }}
          animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0, 1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: (i % 7) * 0.35 + a.ci * 0.5, ease: "easeInOut" }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={`n${i}`}
          cx={n.x}
          cy={n.y}
          r="6"
          fill="#0e111b"
          stroke={n.ci === 3 ? "#34d399" : "#a78bfa"}
          strokeWidth="1.5"
          animate={{ strokeOpacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
      <text x="270" y="78" className="fill-green font-mono text-[9px]">0.94</text>
      <text x="270" y="112" className="fill-muted font-mono text-[9px]">0.06</text>
    </svg>
  );
}

function Agents() {
  const tools = ["plan", "rag", "tool", "code", "critic", "mem"];
  return (
    <div className="relative grid h-full w-full place-items-center">
      <motion.div className="absolute h-44 w-44 rounded-full border border-dashed border-line-2" animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute h-44 w-44" animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }}>
        {tools.map((t, i) => {
          const a = (i / tools.length) * Math.PI * 2;
          return (
            <motion.span
              key={t}
              className="absolute left-1/2 top-1/2 rounded-md border border-line-2 bg-panel px-1.5 py-0.5 font-mono text-[9px] text-cyan"
              style={{ x: Math.cos(a) * 88 - 16, y: Math.sin(a) * 88 - 9 }}
              animate={{ rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            >
              {t}
            </motion.span>
          );
        })}
      </motion.div>
      <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-violet to-cyan font-mono text-[10px] font-bold text-ink shadow-[0_0_60px_-10px_#a78bfa]">
        LLM
        <motion.span className="absolute inset-0 rounded-2xl border border-violet" animate={{ scale: [1, 1.6], opacity: [0.8, 0] }} transition={{ duration: 2, repeat: Infinity }} />
      </div>
    </div>
  );
}

function Erp() {
  const rows = ["F00EMFTB", "S12RBOVL", "B07SPCUS", "G03EMPRL", "A21TZCAB", "F09SPOVL"];
  return (
    <div className="h-full w-full overflow-hidden font-mono text-[10px] [mask-image:linear-gradient(transparent,black_20%,black_80%,transparent)]">
      <motion.div animate={{ y: ["0%", "-50%"] }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }}>
        {[...rows, ...rows].map((r, i) => (
          <div key={i} className="flex items-center gap-2 border-b border-line/60 px-2 py-2">
            <span className="text-amber">{r}</span>
            <span className="text-dim">→</span>
            <span className="text-muted">attrs</span>
            <span className="text-dim">→</span>
            <span className="rounded bg-green/10 px-1.5 text-green">BOM ✓</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Security() {
  return (
    <div className="relative grid h-full w-full place-items-center">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="absolute h-24 w-24 rounded-full border border-cyan/50" animate={{ scale: [1, 2.2], opacity: [0.6, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i }} />
      ))}
      <motion.div className="absolute h-40 w-40 rounded-full [background:conic-gradient(from_0deg,transparent_0deg,rgba(34,211,238,.35)_60deg,transparent_62deg)]" animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
      <svg viewBox="0 0 64 72" className="relative h-20 w-20 drop-shadow-[0_0_20px_rgba(34,211,238,.5)]">
        <path d="M32 2 60 12v22c0 18-12 30-28 36C16 64 4 52 4 34V12Z" fill="rgba(34,211,238,.08)" stroke="#22d3ee" strokeWidth="2" />
        <rect x="22" y="32" width="20" height="16" rx="3" fill="#22d3ee" />
        <path d="M26 32v-6a6 6 0 0 1 12 0v6" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

function DevOps() {
  const stages = ["commit", "build", "test", "scan", "package", "deploy", "observe"];
  const D = 7;
  return (
    <div className="flex h-full w-full items-center px-2">
      {stages.map((s, i) => (
        <div key={s} className="flex flex-1 items-center">
          <div className="flex flex-col items-center gap-2">
            <motion.div
              className="grid h-9 w-9 place-items-center rounded-full border font-mono text-[10px]"
              animate={{
                borderColor: ["#2a3146", "#fbbf24", "#34d399", "#34d399", "#2a3146"],
                color: ["#4a5168", "#fbbf24", "#34d399", "#34d399", "#4a5168"],
                backgroundColor: ["rgba(0,0,0,0)", "rgba(251,191,36,.08)", "rgba(52,211,153,.1)", "rgba(52,211,153,.1)", "rgba(0,0,0,0)"],
              }}
              transition={{ duration: D, repeat: Infinity, times: [0, (i * 0.8) / D, (i * 0.8 + 0.6) / D, 0.93, 1] }}
            >
              {String(i + 1).padStart(2, "0")}
            </motion.div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted">{s}</span>
          </div>
          {i < stages.length - 1 && (
            <div className="relative mx-1 mb-5 h-px flex-1 overflow-hidden bg-line-2">
              <motion.span
                className="absolute inset-y-0 left-0 w-full origin-left bg-green"
                animate={{ scaleX: [0, 0, 1, 1, 0] }}
                transition={{ duration: D, repeat: Infinity, times: [0, (i * 0.8 + 0.6) / D, ((i + 1) * 0.8) / D, 0.93, 1] }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function ExpertiseVisual({ k }: { k: Expertise["key"] }) {
  switch (k) {
    case "fullstack":
      return <FullStack />;
    case "ai":
      return <Neural />;
    case "agents":
      return <Agents />;
    case "erp":
      return <Erp />;
    case "security":
      return <Security />;
    case "devops":
      return <DevOps />;
  }
}
