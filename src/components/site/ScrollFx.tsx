"use client";

import { useEffect } from "react";

/**
 * Deux petits retours discrets au défilement, sans état React :
 *  - une fine barre orange en haut de page indique l'avancement de la lecture ;
 *  - l'en-tête se resserre un peu dès que la page n'est plus tout en haut.
 */
export function ScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      root.style.setProperty("--s-progress", ratio.toFixed(3));
      root.dataset.scrolled = window.scrollY > 24 ? "1" : "0";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      root.style.removeProperty("--s-progress");
      delete root.dataset.scrolled;
    };
  }, []);
  return <div aria-hidden className="s-progress" />;
}
