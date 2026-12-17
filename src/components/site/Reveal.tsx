"use client";

import { useEffect } from "react";

/**
 * Fait apparaître en douceur les blocs `.s-reveal` quand ils entrent à l'écran.
 * Aucun état React : on pose simplement `data-in="1"` sur l'élément (le CSS fait le reste).
 * Sans JavaScript, ou si la personne a réduit les animations, tout reste visible.
 */
export function RevealRoot() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".s-reveal"));
    if (items.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      for (const el of items) el.dataset.in = "1";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "1";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    for (const el of items) io.observe(el);
    return () => io.disconnect();
  }, []);
  return null;
}
