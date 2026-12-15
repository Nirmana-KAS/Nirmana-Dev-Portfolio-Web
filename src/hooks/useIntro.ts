"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

declare global {
  interface Window {
    __introDone?: boolean;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("intro:done", () => {
    window.__introDone = true;
  });
}

const subscribeIntro = (cb: () => void) => {
  window.addEventListener("intro:done", cb);
  return () => window.removeEventListener("intro:done", cb);
};

/** True once the preloader curtain has lifted (immediately on repeat visits). */
export function useIntroDone() {
  return useSyncExternalStore(subscribeIntro, () => !!window.__introDone, () => false);
}

/** Reactive CSS media query (false during SSR). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Live clock for a given IANA time zone, updated every second. */
export function useClock(timeZone: string) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone });
    const update = () => setNow(fmt.format(new Date()));
    const first = requestAnimationFrame(update);
    const id = setInterval(update, 1000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, [timeZone]);
  return now;
}
