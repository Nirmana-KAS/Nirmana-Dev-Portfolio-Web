"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, projects, site } from "@/data/site";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

type Cmd = { id: string; label: string; hint: string; group: string; run: () => void };

/** Ctrl/⌘ + K launcher: jump to sections, open projects, copy email. */
export function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const { scrollTo } = useSmoothScroll();
  const [toast, setToast] = useState("");

  const commands = useMemo<Cmd[]>(() => {
    const close = () => setOpen(false);
    return [
      ...nav.map((n) => ({ id: `go-${n.id}`, label: `Go to ${n.label}`, hint: `#${n.id}`, group: "Navigate", run: () => {
          close();
          scrollTo(`#${n.id}`, { offset: -40 });
        } })),
      ...projects
        .filter((p) => p.href || p.repo)
        .map((p) => ({ id: `p-${p.slug}`, label: p.title, hint: p.href ? "live" : "repo", group: "Projects", run: () => {
          close();
          window.open(p.href ?? p.repo, "_blank", "noopener");
        } })),
      {
        id: "copy",
        label: "Copy email address",
        hint: site.email,
        group: "Actions",
        run: () => {
          navigator.clipboard?.writeText(site.email);
          setToast("Email copied");
          setTimeout(() => setToast(""), 1600);
          close();
        },
      },
      ...site.socials.filter((s) => s.icon !== "mail").map((s) => ({ id: `s-${s.label}`, label: `Open ${s.label}`, hint: s.href.replace("https://", ""), group: "Actions", run: () => {
          close();
          window.open(s.href, "_blank", "noopener");
        } })),
    ];
  }, [scrollTo, setOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[75] flex items-start justify-center bg-ink/70 px-4 pt-[14vh] backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} data-lenis-prevent>
            <Dialog commands={commands} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div className="fixed bottom-6 left-1/2 z-[76] -translate-x-1/2 rounded-full border border-line-2 bg-panel px-4 py-2 font-mono text-xs text-green" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            ✓ {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Dialog({ commands }: { commands: Cmd[] }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const results = commands.filter((c) => (c.label + c.hint + c.group).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const id = setTimeout(() => input.current?.focus(), 30);
    return () => clearTimeout(id);
  }, []);

  return (
            <motion.div
      role="dialog"
      aria-label="Command palette"
      className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-2 bg-panel shadow-[0_40px_120px_-20px_rgba(167,139,250,.35)]"
      initial={{ y: 20, scale: 0.97, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      exit={{ y: 10, scale: 0.98, opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <span className="font-mono text-cyan">❯</span>
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setSel((v) => Math.min(v + 1, results.length - 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setSel((v) => Math.max(v - 1, 0));
            }
            if (e.key === "Enter") results[sel]?.run();
          }}
          placeholder="Type a command or search…"
          className="h-14 flex-1 bg-transparent text-sm outline-none placeholder:text-dim"
          aria-label="Search commands"
        />
        <kbd className="rounded-md border border-line-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
      </div>
      <ul className="max-h-[50vh] overflow-y-auto p-2">
        {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results for “{q}”</li>}
        {results.map((c, i) => {
          const header = i === 0 || results[i - 1].group !== c.group ? c.group : null;
          return (
            <li key={c.id}>
              {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">{header}</p>}
              <button
                onMouseEnter={() => setSel(i)}
                onClick={c.run}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${i === sel ? "bg-line-2/60 text-fg" : "text-muted"}`}
              >
                <span>{c.label}</span>
                <span className="truncate pl-4 font-mono text-[11px] text-dim">{c.hint}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[10px] text-dim">
        <span>↑↓ navigate · ↵ select</span>
        <span>nirmana.dev</span>
      </div>
    </motion.div>
  );
}
