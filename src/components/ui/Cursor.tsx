"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useIntro";

/**
 * Two-part cursor: a precise dot plus a lagging ring that grows over
 * interactive elements. Elements can set `data-cursor="label"` to show text.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "hover" | "label">("idle");
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const lag = { ...pos };
    let raf = 0;
    let visible = false;

    const move = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        lag.x = pos.x;
        lag.y = pos.y;
        dot.current?.style.setProperty("opacity", "1");
        ring.current?.style.setProperty("opacity", "1");
      }
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, [role='button'], input, textarea");
      if (!target) {
        setMode("idle");
        setLabel("");
      } else if (target.dataset.cursor) {
        setMode("label");
        setLabel(target.dataset.cursor);
      } else {
        setMode("hover");
        setLabel("");
      }
    };
    const leave = () => {
      visible = false;
      dot.current?.style.setProperty("opacity", "0");
      ring.current?.style.setProperty("opacity", "0");
    };
    const loop = () => {
      lag.x += (pos.x - lag.x) * 0.16;
      lag.y += (pos.y - lag.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      if (ring.current) ring.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === "label" ? 88 : mode === "hover" ? 52 : 34;
  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] flex items-center justify-center rounded-full border opacity-0 transition-[width,height,background-color,border-color] duration-300 ease-out-expo"
        style={{
          width: size,
          height: size,
          borderColor: mode === "idle" ? "rgba(232,236,244,.35)" : "rgba(167,139,250,.9)",
          backgroundColor: mode === "label" ? "rgba(167,139,250,.92)" : mode === "hover" ? "rgba(167,139,250,.10)" : "transparent",
          mixBlendMode: mode === "label" ? "normal" : "difference",
        }}
      >
        {mode === "label" && <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">{label}</span>}
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[71] h-1.5 w-1.5 rounded-full bg-white opacity-0 mix-blend-difference"
      />
    </>
  );
}
