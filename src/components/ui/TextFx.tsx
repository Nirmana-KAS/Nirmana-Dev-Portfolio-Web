"use client";

import { useEffect, useRef, useState, type ElementType } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EASE = [0.16, 1, 0.3, 1] as const;

/** Masked line-by-word reveal that plays once when scrolled into view. */
export function RevealText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 0.06,
  by = "word",
  wordClassName,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  by?: "word" | "char";
  /** applied to each animated word — use for gradients/italics, which don't paint through transformed children */
  wordClassName?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  let i = 0;

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
          {(by === "char" ? word.split("") : [word]).map((part, pi) => {
            const idx = i++;
            return (
              <motion.span
                key={pi}
                className={`inline-block will-change-transform ${wordClassName ?? ""}`}
                initial={reduce ? false : { y: "110%", rotate: 4 }}
                animate={inView ? { y: "0%", rotate: 0 } : undefined}
                transition={{ duration: 1.05, ease: EASE, delay: delay + idx * stagger }}
              >
                {part}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01ABCDEFX";

/** Decodes text through random glyphs; re-runs whenever `text` changes or on hover. */
export function ScrambleText({ text, className, speed = 28, trigger = "mount" }: { text: string; className?: string; speed?: number; trigger?: "mount" | "hover" | "view" }) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const frame = useRef(0);

  const run = () => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame.current = requestAnimationFrame(() => setOut(text));
      return;
    }
    const total = text.length;
    let tick = 0;
    const step = () => {
      tick++;
      const revealed = Math.floor((tick * speed) / 60);
      setOut(
        text
          .split("")
          .map((c, idx) => (c === " " ? " " : idx < revealed ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (revealed < total) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (trigger === "mount") run();
    return () => cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  useEffect(() => {
    if (trigger === "view" && inView) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={className} onPointerEnter={trigger === "hover" ? run : undefined} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export function ScrollWords({ text, className, highlight = [] }: { text: string; className?: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const words = ref.current?.querySelectorAll("[data-w]");
      if (!words?.length) return;
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => {
        const clean = w.replace(/[^\w-]/g, "").toLowerCase();
        const hl = highlight.includes(clean);
        return (
          <span key={i} aria-hidden>
            <span data-w className={hl ? "font-serif italic text-gradient" : undefined}>
              {w}
            </span>{" "}
          </span>
        );
      })}
    </p>
  );
}

/** Counts up from 0 to `to` once visible. */
export function CountUp({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const obj = { v: 0 };
    const tw = gsap.to(obj, { v: to, duration: reduced ? 0 : 2.2, ease: "expo.out", onUpdate: () => setN(Math.round(obj.v)) });
    return () => {
      tw.kill();
    };
  }, [inView, to]);

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  );
}
